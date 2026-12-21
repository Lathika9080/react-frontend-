
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function PageSection({ eyebrow, title, children }) {
  return (
    <section className="content-section">
      <p className="eyebrow">{eyebrow || "KIDORA"}</p>
      <h1 className="page-title">{title}</h1>
      {children}
    </section>
  );
}

export function About() {
  return (
    <PageSection title="About KIDORA" eyebrow="A little joy in every box">
      <div className="about-layout">
        <div className="about-art">🧸🎨🧩</div>
        <div>
          <h2>Where Little Dreams Become Big Adventures!</h2>
          <p>KIDORA is a happy place for curious little minds. We bring together soft toys, educational toys, building blocks and toy cars to make every playtime special.</p>
          <p>Our aim is to make toy shopping easy, enjoyable and affordable for everyone. We believe that play inspires creativity, learning and imagination.</p>
          <Link className="button" to="/products">Explore our toys</Link>
        </div>
      </div>
    </PageSection>
  );
}


export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      newErrors.name = "Please enter a valid name.";
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);
    setSent(false);

    if (Object.keys(newErrors).length === 0) {
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  return (
    <PageSection
      title="Contact KIDORA"
      eyebrow="We are happy to hear from you!"
    >
      <p>Have a question about a toy or an order? Send us a message.</p>

      <p>
        <strong>Email:</strong> support@kidora.example
      </p>

      <form
        className="site-form narrow-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <label>
          Your Name

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors({ ...errors, name: "" });
              setSent(false);
            }}
            aria-invalid={!!errors.name}
          />

          {errors.name && (
            <span className="error">{errors.name}</span>
          )}
        </label>

        <label>
          Your Email

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: "" });
              setSent(false);
            }}
            aria-invalid={!!errors.email}
          />

          {errors.email && (
            <span className="error">{errors.email}</span>
          )}
        </label>

        <label>
          Your Message

          <textarea
            rows="5"
            placeholder="Enter your message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setErrors({ ...errors, message: "" });
              setSent(false);
            }}
            aria-invalid={!!errors.message}
          />

          {errors.message && (
            <span className="error">{errors.message}</span>
          )}
        </label>

        <button type="submit">Submit</button>
      </form>

      {sent && (
        <p className="notice">
          Thank you! Your message has been submitted successfully.
        </p>
      )}
    </PageSection>
  );
}

export function FAQ() {
  const items = [
    ["What types of toys are available?", "KIDORA offers soft toys, educational toys, building blocks and toy cars."],
    ["How can I place an order?", "Choose the products you like, add them to your cart and continue to the check out page."],
    ["How can I contact KIDORA?", "Send us a message using the contact page."],
    ["Can I change the quantity in my cart?", "Yes. Open your cart and use the plus or minus buttons to change quantities."]
  ];

  return (
    <PageSection title="Frequently Asked Questions" eyebrow="Need a little help?">
      {items.map(([q, a]) => (
        <details className="faq-item" key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </PageSection>
  );
}


export function QuickRequest() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [toyRequest, setToyRequest] = useState("");

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      newErrors.name = "Please enter a valid name.";
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!toyRequest.trim()) {
      newErrors.toyRequest = "Please enter your toy request.";
    } else if (toyRequest.trim().length < 10) {
      newErrors.toyRequest = "Please enter at least 10 characters.";
    }

    setErrors(newErrors);
    setSent(false);

    if (Object.keys(newErrors).length === 0) {
      setSent(true);
      setName("");
      setEmail("");
      setToyRequest("");
    }
  };

  return (
    <PageSection
      title="Quick Request"
      eyebrow="Looking for something special?"
    >
      <p>Looking for a particular toy? Send us a quick request.</p>

      <form
        className="site-form narrow-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <label>
          Name

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors({ ...errors, name: "" });
              setSent(false);
            }}
            aria-invalid={!!errors.name}
          />

          {errors.name && (
            <span className="error">{errors.name}</span>
          )}
        </label>

        <label>
          Email Address

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: "" });
              setSent(false);
            }}
            aria-invalid={!!errors.email}
          />

          {errors.email && (
            <span className="error">{errors.email}</span>
          )}
        </label>

        <label>
          Toy Request

          <textarea
            rows="4"
            placeholder="Tell us what you are looking for"
            value={toyRequest}
            onChange={(e) => {
              setToyRequest(e.target.value);
              setErrors({ ...errors, toyRequest: "" });
              setSent(false);
            }}
            aria-invalid={!!errors.toyRequest}
          />

          {errors.toyRequest && (
            <span className="error">{errors.toyRequest}</span>
          )}
        </label>

        <button type="submit">Send Request</button>

      </form>

      {sent && (
        <p className="notice">
          Thank you! Your toy request has been submitted successfully.
        </p>
      )}

    </PageSection>
  );
}


// LOGIN PAGE WITH VALIDATION

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validateForm = () => {
    const newErrors = {};

    const emailValue = email.trim();

    if (!emailValue) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password.trim()) {
      newErrors.password = "Please enter your password.";
    } else if (password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");

    if (validateForm()) {
      setMessage("Validation successful! This is a demo login. Account authentication is not connected.");
    }
  };

  return (
    <PageSection title="Login to KIDORA" eyebrow="Welcome back!">
      <p>Login to continue shopping.</p>

      <form className="site-form narrow-form" onSubmit={handleLogin} noValidate>

        <label>
          Email Address
          <input
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: "" });
              setMessage("");
            }}
            aria-invalid={!!errors.email}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            placeholder="Enter your password"
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: "" });
              setMessage("");
            }}
            aria-invalid={!!errors.password}
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </label>

        <p>
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        <button type="submit">Login</button>
      </form>

      {message && <p className="notice">{message}</p>}
    </PageSection>
  );
}


export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSent(false);

    const emailValue = email.trim();

    if (!emailValue) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSent(true);
  };

  return (
    <PageSection
      title="Forgot Password"
      eyebrow="Let's help you get back in"
    >
      <p>Enter your email address to request a password reset.</p>

      <form
        className="site-form narrow-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <label>
          Email Address

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
              setSent(false);
            }}
            aria-invalid={!!error}
          />

          {error && <span className="error">{error}</span>}
        </label>

        <button type="submit">Send Reset Request</button>
      </form>

      {sent && (
        <p className="notice">
          Your email format is valid! This is a demo page.
          Password reset functionality is not connected.
        </p>
      )}

      <p>
        <Link to="/login">Back to Login</Link>
      </p>
    </PageSection>
  );
}


export function Logout() {
  const navigate = useNavigate();

  return (
    <PageSection title="Log Out" eyebrow="See you again soon!">
      <p>Use the log out option to end your account session.</p>
      <button onClick={() => navigate("/")}>Log Out</button>
    </PageSection>
  );
}


export function Privacy() {
  return (
    <PageSection
      title="Privacy Policy"
      eyebrow="Your Privacy Matters to Us"
    >
      <p>
        At KIDORA, we value your privacy. This Privacy Policy explains
        how information is collected, used and protected when you visit
        our toy shopping website.
      </p>

      <article className="text-article">
        <h2>1. Information We Collect</h2>
        <p>
          We may collect your name, email address, phone number,
          delivery address and order details when you use our website.
        </p>
      </article>

      <article className="text-article">
        <h2>2. How We Use Your Information</h2>
        <p>
          Your information may be used to process demo orders,
          respond to customer questions, provide support and improve
          your shopping experience.
        </p>
      </article>

      <article className="text-article">
        <h2>3. Payment Information</h2>
        <p>
          KIDORA is a demonstration shopping website. It does not
          process real payments or collect actual card details.
        </p>
      </article>

      <article className="text-article">
        <h2>4. Cookies</h2>
        <p>
          Cookies are small files that websites may use to remember
          user preferences and improve website performance.
        </p>
      </article>

      <article className="text-article">
        <h2>5. Data Protection</h2>
        <p>
          We aim to keep the information entered on our website
          protected. Please avoid sharing sensitive personal
          information through demo forms.
        </p>
      </article>

      <article className="text-article">
        <h2>6. Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, contact
          us through our Contact Us page.
        </p>
      </article>

      <p><strong>Last Updated:</strong> December 2026</p>
    </PageSection>
  );
}



export function Terms() {
  return (
    <PageSection
      title="Terms & Conditions"
      eyebrow="Shopping Made Simple at KIDORA"
    >
      <p>
        Welcome to KIDORA! By accessing and using our website,
        you agree to follow the terms and conditions mentioned below.
      </p>

      <article className="text-article">
        <h2>1. Website Usage</h2>
        <p>
          Users should use the KIDORA website responsibly and provide
          accurate information while using its forms and services.
        </p>
      </article>

      <article className="text-article">
        <h2>2. Products and Prices</h2>
        <p>
          We display toy names, descriptions, images and prices
          to help customers explore our products. Product details
          and availability may change.
        </p>
      </article>

      <article className="text-article">
        <h2>3. Orders</h2>
        <p>
          Customers should review their selected products, quantities
          and delivery information before placing an order.
        </p>
      </article>

      <article className="text-article">
        <h2>4. Payments</h2>
        <p>
          KIDORA is currently a demonstration e-commerce website.
          Payment options are displayed for demonstration purposes
          only. No real payment is processed.
        </p>
      </article>

      <article className="text-article">
        <h2>5. Shipping and Delivery</h2>
        <p>
          Delivery information shown on this website is for
          demonstration purposes. Actual shipping services are
          not currently connected.
        </p>
      </article>

      <article className="text-article">
        <h2>6. Returns and Cancellations</h2>
        <p>
          Return and cancellation services are not currently
          connected to this demonstration website. Contact support
          for questions about the displayed products.
        </p>
      </article>

      <article className="text-article">
        <h2>7. Intellectual Property</h2>
        <p>
          Website content, branding, layout and design should not
          be copied or reused without appropriate permission.
        </p>
      </article>

      <article className="text-article">
        <h2>8. Contact Information</h2>
        <p>
          For questions about these Terms & Conditions, visit
          our Contact Us page.
        </p>
      </article>

      <p><strong>Last Updated:</strong> December 2026</p>
    </PageSection>
  );
}
