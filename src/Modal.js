import "./LoanFormStyle.css";

export default function Modal({ isVisible, message, error }) {
  if (isVisible) {
    return (
      <div id="modal">
        <div id="modalContent">
          <h1
            style={{
              display: "flex",
              justifyContent: "center",
              color: error != null ? "red" : "green",
            }}
          >
            {error != null ? error : message}
          </h1>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
}
