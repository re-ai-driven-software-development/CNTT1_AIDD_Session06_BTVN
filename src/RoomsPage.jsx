import {useEffect, useRef, useState} from 'react';
import {formatDateVN} from './utils/date.js';

export default function RoomsPage({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dateInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    Promise.all([
      fetch('/api/rooms').then((res) => {
        if (!res.ok) throw new Error('Không thể tải danh sách phòng');
        return res.json();
      }),
      fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}`).then((res) => {
        if (!res.ok) throw new Error('Không thể tải lịch đặt phòng');
        return res.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        setRooms(roomsData);
        setBookings(bookingsData.filter((item) => item.status === 'Đã đặt'));
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  const openDatePicker = () => {
    try {
      dateInputRef.current?.showPicker?.();
    } catch {
      dateInputRef.current?.focus();
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="date-filter-wrap">
        <div className="date-pill" onClick={openDatePicker}>
          <span>Ngày: {formatDateVN(selectedDate)}</span>
          <input
            ref={dateInputRef}
            type="date"
            className="date-pill-input"
            aria-label="Chọn ngày xem phòng"
            value={selectedDate}
            onChange={(e) => {
              if (e.target.value) setSelectedDate(e.target.value);
            }}
          />
        </div>
      </div>

      {error && <p className="feedback-error">{error}</p>}
      {loading && <p className="feedback-muted">Đang tải danh sách phòng...</p>}

      {!loading && !error && rooms.length === 0 && (
        <p className="feedback-muted">Chưa có phòng họp nào.</p>
      )}

      {!loading && !error && rooms.length > 0 && (
        <div className="card-grid">
          {rooms.map((room) => {
            const roomBookings = bookings.filter((b) => b.roomId === room.id);
            return (
              <article key={room.id} className="card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-text">Sức chứa: {room.capacity} người</p>
                <div className="card-slots">
                  {roomBookings.length === 0 ? (
                    <p className="card-text">Còn trống cả ngày</p>
                  ) : (
                    roomBookings.map((booking) => (
                      <p key={booking.id} className="card-text">
                        {booking.startTime}–{booking.endTime} đã đặt
                      </p>
                    ))
                  )}
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
