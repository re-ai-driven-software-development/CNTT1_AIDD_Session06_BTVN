import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';

const TABS = [
  {id: 'book', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('book');
  const [prefill, setPrefill] = useState({roomId: '', date: ''});

  const handleBookRoom = (roomId, date) => {
    setPrefill({roomId, date});
    setActiveTab('book');
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="nav-tabs" aria-label="Điều hướng chính">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-tab ${activeTab === tab.id ? 'nav-tab-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-container">
        {activeTab === 'book' && (
          <BookingForm initialRoomId={prefill.roomId} initialDate={prefill.date} />
        )}
        {activeTab === 'rooms' && <RoomsPage onBookRoom={handleBookRoom} />}
        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
