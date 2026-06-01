function ForgotPassword({ onBackToLogin }) {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', 'Segoe UI', sans-serif",
        padding: "20px",
      }}
    >
      <style>
        {`
          @media (max-width: 768px) {
            .forgot-container {
              width: 100% !important;
              height: auto !important;
              flex-direction: column !important;
            }
            .forgot-left {
              padding: 30px 20px !important;
            }
            .forgot-right {
              padding: 30px 20px !important;
            }
            .forgot-title {
              font-size: 32px !important;
            }
            .forgot-subtitle {
              font-size: 24px !important;
            }
            .forgot-description {
              font-size: 13px !important;
            }
            .forgot-form-title {
              font-size: 24px !important;
            }
          }
          @media (max-width: 480px) {
            .forgot-container {
              border-radius: 15px !important;
              border: 2px solid #c4dffa !important;
            }
            .forgot-left {
              padding: 20px 15px !important;
            }
            .forgot-right {
              padding: 20px 15px !important;
            }
            .forgot-title {
              font-size: 24px !important;
            }
            .forgot-subtitle {
              font-size: 20px !important;
            }
            .forgot-description {
              font-size: 12px !important;
            }
            .forgot-form-title {
              font-size: 20px !important;
            }
            .forgot-logo-box {
              width: 40px !important;
              height: 40px !important;
            }
          }
        `}
      </style>
      <div
        className="forgot-container"
        style={{
          width: "900px",
          height: "500px",
          display: "flex",
          borderRadius: "30px",
          overflow: "hidden",
          backgroundColor: "#fff",
          border: "3px solid #c4dffa",
          boxShadow: "0 0 25px rgba(77,166,255,0.6)",
        }}
      >
        {/* LEFT SIDE - WELCOME MESSAGE */}
        <div
          className="forgot-left"
          style={{
            flex: 1,
            background:
              "linear-gradient(to bottom right, #0E1F3F, #2552A5)",
            color: "white",
            padding: "50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}>
            <div
              className="forgot-logo-box"
              style={{
                width: "50px",
                height: "50px",
                backgroundColor: "#4da6ff",
                borderRadius: "12px",
                marginRight: "15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
              }}
            >
              🎧
            </div>
            <h1 className="forgot-title" style={{ fontSize: "28px", margin: 0, fontWeight: "700" }}>IT Helpdesk</h1>
          </div>

          <h2 className="forgot-subtitle" style={{ fontSize: "36px", lineHeight: "1.3", margin: "0 0 20px 0", fontWeight: "700" }}>
            Reset Your Password
          </h2>

          <p className="forgot-description" style={{ color: "#b0c4de", fontSize: "14px", lineHeight: "1.6", fontWeight: "400" }}>
            Don't worry! We'll help you reset your password and get back to your IT Support Portal quickly and securely.
          </p>
        </div>

        {/* RIGHT SIDE - RESET PASSWORD FORM */}
        <div
          className="forgot-right"
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#ffffff",
            padding: "40px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "300px",
              marginLeft: "-30px",
            }}
          >
            <h2 className="forgot-form-title" style={{ fontSize: "28px", marginBottom: "30px", color: "#000", fontWeight: "700", letterSpacing: "-0.5px" }}>
              Reset Password
            </h2>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "10px", fontSize: "14px", color: "#333", fontWeight: "600", textAlign: "left" }}>
                Email
              </label>
              <input
                type="email"
                placeholder="Enter Your Email"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  backgroundColor: "#f8f8f8",
                  fontSize: "14px",
                  boxSizing: "border-box",
                  fontFamily: "'Poppins', 'Segoe UI', sans-serif",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "10px", fontSize: "14px", color: "#333", fontWeight: "600", textAlign: "left" }}>
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter New Password"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  backgroundColor: "#f8f8f8",
                  fontSize: "14px",
                  boxSizing: "border-box",
                  fontFamily: "'Poppins', 'Segoe UI', sans-serif",
                }}
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "10px", fontSize: "14px", color: "#333", fontWeight: "600", textAlign: "left" }}>
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm Password"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  backgroundColor: "#f8f8f8",
                  fontSize: "14px",
                  boxSizing: "border-box",
                  fontFamily: "'Poppins', 'Segoe UI', sans-serif",
                }}
              />
            </div>

            <div
              style={{
                textAlign: "right",
                marginBottom: "25px",
                fontSize: "13px",
              }}
            >
              <button 
                onClick={onBackToLogin}
                style={{ color: "#333", textDecoration: "none", cursor: "pointer", fontWeight: "500", background: "none", border: "none", fontSize: "13px", padding: 0 }}>
                Back to Login ?
              </button>
            </div>

            <button
              style={{
                width: "100%",
                padding: "12px 14px",
                backgroundColor: "#1f4ba8",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                letterSpacing: "0.3px",
              }}
            >
              Reset Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;