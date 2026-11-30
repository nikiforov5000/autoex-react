import "./SendFormStatus.scss";

interface SendFormStatusProps {
  status: string;
}

function SendFormStatus({ status }: SendFormStatusProps) {
  return (
    <p className="status-message" role="status" aria-live="polite">
      {status}
    </p>
  );
}

export default SendFormStatus;
