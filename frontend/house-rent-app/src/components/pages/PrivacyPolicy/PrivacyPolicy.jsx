import React from 'react';
import './PrivacyPolicy.css'
const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-container" style={{ padding: '2rem', lineHeight: '1.6' }}>
      <h1>Privacy Policy – Tru Owners</h1>

      <h2>1. Introduction</h2>
      <p>
        Tru Owners is committed to protecting your privacy. This policy outlines how we collect,
        use, and protect your personal information.
      </p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li>Name, contact number, email address</li>
        <li>Property details (for owners)</li>
        <li>User location and preferences</li>
        <li>IP address, browser type, and cookies</li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <ul>
        <li>To list and promote your property</li>
        <li>To facilitate direct communication between buyers and sellers</li>
        <li>To improve user experience and site performance</li>
        <li>To send updates, alerts, or promotional content</li>
      </ul>

      <h2>4. Data Sharing</h2>
      <p>We do not sell or rent your personal information. However, we may share data with:</p>
      <ul>
        <li>Verified buyers/sellers as required</li>
        <li>Service providers (legal advisors, payment gateways)</li>
        <li>Authorities when required by law</li>
      </ul>

      <h2>5. Data Security</h2>
      <p>
        We implement industry-standard encryption, firewalls, and secure servers to safeguard your data.
      </p>

      <h2>6. Cookies</h2>
      <p>
        Our site uses cookies to enhance your browsing experience. You can disable cookies in your
        browser settings, though this may impact site functionality.
      </p>

      <h2>7. User Rights</h2>
      <p>You may:</p>
      <ul>
        <li>Access and update your data</li>
        <li>Delete your account</li>
        <li>Request data removal by contacting our support team</li>
      </ul>

      <h2>8. Third-Party Links</h2>
      <p>
        Tru Owners may contain links to external websites. We are not responsible for the privacy
        practices of third-party sites.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We reserve the right to update our privacy policy from time to time. Continued use of the
        website constitutes acceptance of the revised policy.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        If you have any questions regarding our privacy practices, please email us at:
        <br />
        📧 <a href="mailto:support@truowners.com">support@truowners.com</a>
      </p>
    </div>
  );
};

export default PrivacyPolicy;
