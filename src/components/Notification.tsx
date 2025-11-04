import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  InfoCircleOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { RootState } from "../store";
import { removeNotification } from "../store/slices/notificationSlice";
import "../styles/Notification.css";

const Notification: React.FC = () => {
  const dispatch = useDispatch();
  const notifications = useSelector(
    (state: RootState) => state.notification.notifications
  );

  useEffect(() => {
    notifications.forEach((notification) => {
      const timer = setTimeout(() => {
        dispatch(removeNotification(notification.id));
      }, 3000);

      return () => clearTimeout(timer);
    });
  }, [notifications, dispatch]);

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return (
          <CheckCircleOutlined className="notification-icon notification-icon-success" />
        );
      case "error":
        return (
          <CloseCircleOutlined className="notification-icon notification-icon-error" />
        );
      default:
        return (
          <InfoCircleOutlined className="notification-icon notification-icon-info" />
        );
    }
  };

  const handleClose = (id: string) => {
    dispatch(removeNotification(id));
  };

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div
      className="notification-container"
      data-testid="notification-container"
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification notification-${notification.type}`}
          data-testid={`notification-${notification.type}`}
        >
          {getIcon(notification.type)}
          <div className="notification-content">
            <p className="notification-message">{notification.message}</p>
            {notification.productName && (
              <p className="notification-product">{notification.productName}</p>
            )}
          </div>
          <button
            className="notification-close"
            onClick={() => handleClose(notification.id)}
          >
            <CloseOutlined />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Notification;
