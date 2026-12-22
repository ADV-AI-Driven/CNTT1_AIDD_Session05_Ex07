import {useEffect, useState} from 'react';

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/rooms').then((res) => {
        if (!res.ok) throw new Error('Không tải được danh sách phòng');
        return res.json();
      }),
      fetch('/api/bookings').then((res) => {
        if (!res.ok) throw new Error('Không tải được danh sách lịch');
        return res.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        setRooms(roomsData);
        if (roomsData.length > 0) {
          setSelectedRoomId(String(roomsData[0].id));
        }
        setBookings(bookingsData);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải lịch theo phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  const roomBookings = bookings
    .filter((b) => String(b.roomId) === selectedRoomId)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.startTime.localeCompare(b.startTime);
    });

  return (
    <section className="room-schedule">
      <div className="form-field" style={{marginBottom: '16px'}}>
        <label htmlFor="room-select">Chọn phòng</label>
        <select
          id="room-select"
          value={selectedRoomId}
          onChange={(e) => setSelectedRoomId(e.target.value)}
        >
          {rooms.map((room) => (
            <option key={room.id} value={String(room.id)}>
              {room.name}
            </option>
          ))}
        </select>
      </div>

      {roomBookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {roomBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {booking.date} · {booking.startTime} - {booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
