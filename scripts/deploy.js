import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import mime from 'mime-types';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY; // Use service role if possible, but anon might work if RLS allows or if we use it for storage

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);
const BUCKET_NAME = 'quizz-hosting';
const DIST_DIR = path.resolve('dist');

async function deploy() {
    console.log('🚀 Starting deployment to Supabase Storage...');

    // 1. Create bucket if not exists
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    if (listError) {
        console.error('Error listing buckets:', listError.message);
        return;
    }

    const exists = buckets.find(b => b.name === BUCKET_NAME);
    if (!exists) {
        console.log(`Creating bucket "${BUCKET_NAME}"...`);
        const { error: createError } = await supabase.storage.createBucket(BUCKET_NAME, {
            public: true,
            allowedMimeTypes: ['text/html', 'text/css', 'application/javascript', 'image/svg+xml', 'image/png']
        });
        if (createError) {
            console.error('Error creating bucket:', createError.message);
            console.log('TIP: Ensure your Anon Key has permission or use Service Role Key.');
            return;
        }
    }

    // 2. Upload files
    async function uploadDir(dir, base = '') {
        const files = fs.readdirSync(dir);
        for (const file of files) {
            const fullPath = path.join(dir, file);
            const relativePath = path.join(base, file);

            if (fs.statSync(fullPath).isDirectory()) {
                await uploadDir(fullPath, relativePath);
            } else {
                const fileBuffer = fs.readFileSync(fullPath);
                const contentType = mime.lookup(fullPath) || 'application/octet-stream';

                console.log(`Uploading ${relativePath} (${contentType})...`);
                const { error: uploadError } = await supabase.storage.from(BUCKET_NAME).upload(relativePath, fileBuffer, {
                    contentType,
                    cacheControl: '3600',
                    upsert: true
                });

                if (uploadError) {
                    console.error(`Error uploading ${relativePath}:`, uploadError.message);
                }
            }
        }
    }

    await uploadDir(DIST_DIR);
    console.log('\n✅ Deployment complete!');
    console.log(`🔗 URL: ${supabaseUrl}/storage/v1/object/public/${BUCKET_NAME}/index.html`);
}

deploy();
