import { Card } from "react-bootstrap";
import '../../assets/css/components/cards/StatsCard.css'
const StatsCard = ({
  title,
  value,
  icon: Icon,
  iconBg = "primary",
  trend,
  trendText,
}) => {
  return (
    <Card className="border-0 shadow-sm rounded-4 h-100 stats-card">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">

          <div>
            <p className="text-muted mb-2 fw-medium">
              {title}
            </p>

            <h2 className="fw-bold mb-3">
              {value.toLocaleString()}
            </h2>

            {trend && (
              <small className="text-success fw-semibold">
                {trend}
                <span className="text-muted fw-normal ms-1">
                  {trendText}
                </span>
              </small>
            )}
          </div>

          <div
            className={`bg-${iconBg} bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center`}
            style={{
              width: 55,
              height: 55,
            }}
          >
            <Icon
              size={24}
              className={`text-${iconBg}`}
            />
          </div>

        </div>
      </Card.Body>
    </Card>
  );
};

export default StatsCard;