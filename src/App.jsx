import { useState, useEffect } from 'react';

const locationData = {
  bangkok: ['เขตพระนคร', 'เขตปทุมวัน', 'เขตจตุจักร'],
  chiangmai: ['เมืองเชียงใหม่', 'แม่ริม', 'หางดง'],
  phuket: ['เมืองภูเก็ต', 'กะทู้', 'ถลาง']
};

function App() {
  const [selectedProvince, setSelectedProvince] = useState('');
  const [districts, setDistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState('');

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>เลือกพื้นที่บริการ</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <label>จังหวัด: </label>
        <select value={selectedProvince} onChange={(e) => setSelectedProvince(e.target.value)}>
          <option value="">-- เลือกจังหวัด --</option>
          <option value="bangkok">กรุงเทพมหานคร</option>
          <option value="chiangmai">เชียงใหม่</option>
          <option value="phuket">ภูเก็ต</option>
        </select>
      </div>

      <div>
        <label>อำเภอ/เขต: </label>
        <select 
          value={selectedDistrict} 
          onChange={(e) => setSelectedDistrict(e.target.value)}
          disabled={!selectedProvince} // ปิดไว้ถ้ายังไม่เลือกจังหวัด
        >
          <option value="">-- เลือกอำเภอ/เขต --</option>
          {districts.map((dist) => (
            <option key={dist} value={dist}>{dist}</option>
          ))}
        </select>
      </div>

      <p style={{ marginTop: '20px', color: 'green' }}>
        คุณเลือก: <b>{selectedProvince} - {selectedDistrict}</b>
      </p>
    </div>
  );
}

export default App