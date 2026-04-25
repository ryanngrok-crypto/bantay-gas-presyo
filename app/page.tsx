import { supabase } from './supabase'

export default async function Home() {
  const { data: stations } = await supabase
    .from('gas_stations')
    .select('*')
    .order('diesel', { ascending: true });

  return (
    <main style={{ padding: '20px', backgroundColor: '#f4f7f6', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#1a365d', marginBottom: '20px' }}>⛽ Bantay Gas Presyo - Isabel</h1>
      
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        {stations?.map((station) => (
          <div key={station.id} style={{ 
            backgroundColor: '#ffffff', 
            borderRadius: '15px', 
            padding: '20px', 
            marginBottom: '15px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0'
          }}>
            <h2 style={{ margin: '0 0 10px 0', color: '#2d3748', fontSize: '1.2rem' }}>{station.name}</h2>
            <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 15px 0' }}>{station.location}</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              <div style={{ textAlign: 'center', backgroundColor: '#edf2f7', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '10px', fontWeight: 'bold', color: '#4a5568' }}>DIESEL</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#e53e3e' }}>₱{station.diesel || '--'}</div>
              </div>
              <div style={{ textAlign: 'center', backgroundColor: '#edf2f7', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '10px', fontWeight: 'bold', color: '#4a5568' }}>GAS 91</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2b6cb0' }}>₱{station.gas_91 || '--'}</div>
              </div>
              <div style={{ textAlign: 'center', backgroundColor: '#edf2f7', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '10px', fontWeight: 'bold', color: '#4a5568' }}>GAS 95</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2f855a' }}>₱{station.gas_95 || '--'}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}