import { useNavigate } from 'react-router-dom';
import './Lobby.css';

interface Table {
  id: number;
  name: string;
  seats: { id: number; occupied: boolean; playerName?: string }[];
}

const tables: Table[] = [
  {
    id: 1,
    name: '第一桌',
    seats: [
      { id: 1, occupied: false },
      { id: 2, occupied: false },
    ],
  },
  {
    id: 2,
    name: '第二桌',
    seats: [
      { id: 1, occupied: true, playerName: '棋圣' },
      { id: 2, occupied: false },
    ],
  },
  {
    id: 3,
    name: '第三桌',
    seats: [
      { id: 1, occupied: true, playerName: '小明' },
      { id: 2, occupied: true, playerName: '小红' },
    ],
  },
  {
    id: 4,
    name: '第四桌',
    seats: [
      { id: 1, occupied: false },
      { id: 2, occupied: false },
    ],
  },
];

export function Lobby() {
  const navigate = useNavigate();

  const handleSeatClick = (tableId: number, seatId: number, occupied: boolean) => {
    if (occupied) {
      // 观战模式
      navigate(`/game/${tableId}?mode=watch`);
    } else {
      // 入座对弈
      navigate(`/game/${tableId}?seat=${seatId}`);
    }
  };

  return (
    <div className="lobby">
      <h1>🏮 棋牌室 🏮</h1>
      <p className="lobby-hint">选择座位入座，或点击已满桌观战</p>
      
      <div className="tables-container">
        {tables.map((table) => (
          <div key={table.id} className="table-card">
            <div className="table-name">{table.name}</div>
            <div className="table-board">
              <div className="table-surface">
                <span className="table-icon">♟</span>
              </div>
              <div className="seats">
                {table.seats.map((seat) => (
                  <div
                    key={seat.id}
                    className={`seat ${seat.occupied ? 'occupied' : 'empty'} seat-${seat.id}`}
                    onClick={() => handleSeatClick(table.id, seat.id, seat.occupied)}
                  >
                    {seat.occupied ? (
                      <>
                        <div className="player-avatar">👤</div>
                        <div className="player-name">{seat.playerName}</div>
                      </>
                    ) : (
                      <div className="empty-seat">空位</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="table-status">
              {table.seats.every(s => s.occupied) ? '对弈中' : 
               table.seats.some(s => s.occupied) ? '等待中' : '空闲'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
