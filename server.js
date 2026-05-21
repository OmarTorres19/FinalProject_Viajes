const supabase = require('./config/database');

async function testConnection() {
  const { data, error } = await supabase
    .from('activities').select('count');
  if (error) console.error('❌ DB error:', error);
  else console.log('✅ Supabase conectado');
}
testConnection();