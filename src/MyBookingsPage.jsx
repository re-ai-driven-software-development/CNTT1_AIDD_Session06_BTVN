import {useEffect, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const CURRENT_USER = 'Nam';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = () => {
    setLoading(true);
    setError('');
    fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`)
      .then((res) => {
        if (!res.ok) throw new Error('Không thể tải lịch của tôi');
        return res.json();
      })
      .then((data) => {
        setBookings(data);
      })
      .catch((err) => {
        setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleConfirmCancel = async () => {
    if (!confirmTarget) return;
    setCancelling(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/bookings/${confirmTarget.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch');
      } else {
        setNotice(`Đã hủy lịch "${confirmTarget.title}"`);
        setConfirmTarget(null);
        loadBookings();
      }
    } catch {
      setError('Không thể kết nối máy chủ để hủy lịch');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Lịch của tôi</h1>

      {notice && <p className="feedback-success">{notice}</p>}
      {error && <p className="feedback-error">{error}</p>}
      {loading && <p className="feedback-muted">Đang tải lịch đặt...</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="feedback-muted">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isBooked = booking.status === 'Đã đặt';
            return (
              <article key={booking.id} className="card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-text">{booking.roomName}</p>
                <p className="card-text">
                  {formatDateVN(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
                <div className="badge-row">
                  <span className={isBooked ? 'badge badge-booked' : 'badge badge-cancelled'}>
                    {booking.status}
                  </span>
                </div>
                {isBooked && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => setConfirmTarget(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cancel-dialog-title">
          <div className="modal-box">
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-desc">
              Bạn có chắc chắn muốn hủy cuộc họp <strong>{confirmTarget.title}</strong> tại{' '}
              <strong>{confirmTarget.roomName}</strong> vào ngày {formatDateVN(confirmTarget.date)} (
              {confirmTarget.startTime}–{confirmTarget.endTime}) không?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={cancelling}
                onClick={() => setConfirmTarget(null)}
              >
                Quay lại
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={cancelling}
                onClick={handleConfirmCancel}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
