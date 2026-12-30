import React from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Alert,
} from "react-bootstrap";
import { sharedStyles } from "../styles";
import "bootstrap/dist/css/bootstrap.min.css";
import nsaLogo from "../assets/logos/customers/nsa.png";
import iPhoneDuoImage from "../assets/gsmc/iphone-duo.jpg";
import giftCardImage from "../assets/gsmc/gift-card.jpg";
import socksImage from "../assets/gsmc/socks.png";
import { db } from "../firebase";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

// One collection per year, so past entrants can enter again.
const ENTRIES_COLLECTION = "gsmc2027";

const RUNNER_UP_PRIZES = [
  { src: giftCardImage, label: "Amazon gift cards" },
  { src: socksImage, label: "Nammu socks" },
];

const GSMCSweepstakes = () => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    company: "",
    title: "",
  });
  const [hasSubmitted, setHasSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (hasSubmitted || error) {
      setHasSubmitted(false);
      setError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Check if email already exists
      const emailDocRef = doc(db, ENTRIES_COLLECTION, formData.email);
      const emailDoc = await getDoc(emailDocRef);

      if (emailDoc.exists()) {
        setError(
          "This email has already been entered. Each email can only enter once."
        );
        setIsLoading(false);
        return;
      }

      // Write to Firestore
      await setDoc(emailDocRef, {
        name: formData.name,
        title: formData.title,
        company: formData.company,
        submissionTime: serverTimestamp(),
      });

      // Send confirmation email
      try {
        await fetch(
          "https://website-backend-blush.vercel.app/send-sweepstakes-confirmation-email",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              to: formData.email,
              name: formData.name,
            }),
          }
        );
      } catch (emailError) {
        // Log email error but don't fail the submission
        console.error("Error sending confirmation email:", emailError);
      }

      setHasSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        title: "",
      });

      // Redirect to home page after 2 seconds
      setTimeout(() => {
        // Full page load so Bootstrap's global CSS doesn't leak into the site.
        window.location.assign("/");
      }, 2000);
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("An error occurred while submitting. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const { colors } = sharedStyles;

  return (
    <>
      <Container
        fluid
        className="d-flex align-items-center justify-content-center min-vh-100 py-5 px-3"
        style={{
          background: `radial-gradient(circle at top left, ${colors.primary.light}, ${colors.secondary.light})`,
          fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
        }}
      >
        <Card
          className="w-100"
          style={{ maxWidth: "560px", borderRadius: "16px" }}
        >
          <Card.Body className="px-3 px-sm-4 py-4">
            <Card.Title
              as="h1"
              className="mb-3 text-center"
              style={{
                color: colors.primary.dark,
                fontWeight: "700",
                letterSpacing: "0.5px",
                fontSize: "1.6rem",
              }}
            >
              GSMC 2027 Sweepstakes
            </Card.Title>
            <div
              className="d-flex align-items-center justify-content-center gap-3 mb-4"
              style={{ flexWrap: "wrap" }}
            >
              <img
                src="/logo.png"
                alt="Nammu Logo"
                style={{ maxHeight: "26px", width: "auto" }}
              />
              <span
                style={{
                  fontSize: "18px",
                  color: colors.text.medium,
                  fontWeight: "bold",
                }}
              >
                ×
              </span>
              <img
                src={nsaLogo}
                alt="National Seafood Association Logo"
                style={{ maxHeight: "76px", width: "auto" }}
              />
            </div>
            <hr
              style={{
                borderColor: colors.primary.medium,
                opacity: 0.3,
                margin: "0 auto 1.5rem auto",
                maxWidth: "80%",
              }}
            />
            <div className="text-center mb-4">
              <h2
                className="mb-3"
                style={{
                  color: colors.primary.dark,
                  fontSize: "clamp(1.6rem, 8vw, 2rem)",
                  fontWeight: "700",
                  letterSpacing: "-0.02em",
                }}
              >
                Win an iPhone Duo
              </h2>
              <img
                src={iPhoneDuoImage}
                alt="iPhone Duo"
                style={{
                  display: "block",
                  width: "72%",
                  maxWidth: "290px",
                  height: "auto",
                  margin: "0 auto 1.5rem",
                  // Lift the photo's off-white background to white.
                  filter: "brightness(1.03)",
                }}
              />
              <div
                className="mb-2"
                style={{
                  color: colors.primary.dark,
                  fontSize: "1rem",
                  fontWeight: "600",
                }}
              >
                More chances to win
              </div>
              <div className="d-flex gap-3">
                {RUNNER_UP_PRIZES.map((prize) => (
                  <div
                    key={prize.label}
                    style={{
                      flex: "1 1 0",
                      minWidth: 0,
                      padding: "1rem 0.5rem 0.75rem",
                      border: `1px solid ${colors.line}`,
                      borderRadius: "12px",
                    }}
                  >
                    <img
                      src={prize.src}
                      alt=""
                      style={{
                        display: "block",
                        width: "100%",
                        height: "60px",
                        objectFit: "contain",
                      }}
                    />
                    <div
                      className="mt-2"
                      style={{
                        color: colors.text.dark,
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      {prize.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label style={{ color: colors.text.dark }}>
                  Full name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: colors.text.dark }}>
                  Title
                </Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  placeholder="Your job title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: colors.text.dark }}>
                  Company
                </Form.Label>
                <Form.Control
                  type="text"
                  name="company"
                  placeholder="Your company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: colors.text.dark }}>
                  Work email
                </Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button
                type="submit"
                className="w-100"
                disabled={isLoading}
                style={{
                  backgroundColor: colors.primary.medium,
                  borderColor: colors.primary.medium,
                }}
              >
                {isLoading ? "Submitting..." : "Enter sweepstakes"}
              </Button>
            </Form>

            <Card.Text
              className="small mt-3 mb-0"
              style={{ color: colors.text.light }}
            >
              By entering, you confirm you are attending GSMC 2027 and consent to be
              contacted by Nammu regarding this giveaway and related updates.
            </Card.Text>

            {error && (
              <Alert
                variant="danger"
                className="mt-3"
                onClose={() => setError("")}
                dismissible
              >
                {error}
              </Alert>
            )}
            {hasSubmitted && (
              <Alert
                className="mt-3"
                style={{
                  backgroundColor: colors.accentColors.successBg,
                  color: colors.accentColors.success,
                  borderColor: colors.accentColors.success,
                }}
              >
                Thank you for entering! Your submission has been received.
              </Alert>
            )}
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default GSMCSweepstakes;
