const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Get environment variables or use defaults from our client file
const SUPABASE_URL = process.env.SUPABASE_URL || "https://xushltzuspwxgrgymgzg.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY || ""; // Service key with more privileges than the public key

if (!SUPABASE_KEY) {
  console.error("Error: SUPABASE_SERVICE_KEY environment variable is required");
  process.exit(1);
}

// Create Supabase client with admin privileges
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function applyMigrations() {
  try {
    // Read all migrations from the migrations directory
    const migrationsDir = path.join(__dirname, '../supabase/migrations');
    const migrationFiles = fs.readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort(); // Sort to apply in order

    console.log(`Found ${migrationFiles.length} migration files`);

    for (const migrationFile of migrationFiles) {
      console.log(`Applying migration: ${migrationFile}`);
      
      // Read SQL content
      const sql = fs.readFileSync(path.join(migrationsDir, migrationFile), 'utf8');
      
      // Execute SQL with Supabase's rpc (requires properly configured service role key)
      const { error } = await supabase.rpc('exec_sql', { sql });
      
      if (error) {
        throw new Error(`Migration failed for ${migrationFile}: ${error.message}`);
      }
      
      console.log(`Successfully applied migration: ${migrationFile}`);
    }

    console.log('All migrations applied successfully!');
  } catch (error) {
    console.error('Error applying migrations:', error.message);
    process.exit(1);
  }
}

// Run the migrations
applyMigrations(); 