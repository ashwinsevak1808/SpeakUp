import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { alternates: { canonical: "/privacy" }, title: "Privacy Policy", description: "How SpeakEasy collects, uses and protects your personal data." };

export default function Privacy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="5 December 2026"
      intro={`This policy explains what personal data ${SITE.legalName} collects when you use our website and online English course, why we collect it, and the choices you have.`}>
      <p>{SITE.legalName} (&ldquo;SpeakEasy&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) runs the website {SITE.url.replace(/^https?:\/\//, "")} and the SpeakEasy learning app. We handle your personal data in line with India&rsquo;s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 and its rules. By creating an account or using our services, you agree to this policy.</p>

      <h2>At a glance</h2>
      <ul>
        <li>We collect only what we need to run your course: your name, email, optional phone number, your learning progress and what you buy.</li>
        <li>We <strong>do not</strong> record your voice, see your card or UPI details, show you ads or sell your data.</li>
        <li>You can ask us to show, correct or delete your data at any time by writing to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</li>
      </ul>

      <h2>1. What we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li><strong>Account details:</strong> your name and email address, and a password if you choose to set one (stored only in hashed form; we can never read it). Optionally, your phone number.</li>
        <li><strong>Sign-in codes:</strong> when you log in with an email code, we email you a one-time code. It works only once and expires after a short time.</li>
        <li><strong>Learning preferences:</strong> your level, goal, chosen voice and reading speed, and a profile photo or avatar if you add one.</li>
        <li><strong>Messages and forms:</strong> what you send us through the contact form, demo request, level test, free e-book form or email. This is usually your name, phone number, email and your message or answers.</li>
        <li><strong>Enrolment requests:</strong> the plan you ask for and any note you add.</li>
      </ul>
      <h3>Information created while you learn</h3>
      <ul>
        <li><strong>Progress:</strong> lessons and tests completed, answers you got wrong (for your review list), points, streak days and certificates.</li>
        <li><strong>Classes:</strong> the live classes and private sessions you book.</li>
        <li><strong>Notes by trainers:</strong> short notes our trainers may write about your progress, to teach you better.</li>
        <li><strong>Certificates:</strong> your certificate shows your name, the plan and the date it was issued. Anyone who has your certificate ID can check these three details on our <Link href="/verify">verification page</Link>, so employers can confirm it is genuine.</li>
        <li><strong>Activity:</strong> the date you joined and the last time you used the app, so our trainers can see who may need help.</li>
      </ul>
      <h3>Payments</h3>
      <p>Payments are processed by a secure, RBI-regulated payment gateway. We never see or store your card number, UPI PIN, bank password or CVV. We keep only what we need to confirm and support your purchase: the amount, what it was for, the date, its status and the order and payment reference numbers.</p>
      <h3>Speaking exercises</h3>
      <p>When you practise speaking, your browser&rsquo;s built-in speech recognition turns your voice into text on your device so the app can check it. <strong>We do not record or store your voice.</strong> Depending on your browser, the company that makes your browser may process the audio to recognise it, under its own privacy policy.</p>
      <h3>Technical information</h3>
      <p>We use essential cookies and similar storage to keep you logged in and to remember simple settings. Our hosting providers may log technical data such as IP address, browser type and the time of a request, to keep the service secure and working. We do not use advertising cookies and we do not sell your data.</p>
      <p><strong>Analytics (only if you agree):</strong> if you click &ldquo;Accept&rdquo; on our cookie notice, an analytics service measures how the website is used: pages viewed, how you arrived (for example from a search), approximate location (city or country), device and browser. It does not receive your name, email or learning answers. If you click &ldquo;Decline&rdquo;, no analytics cookies are set. You can change your choice at any time with &ldquo;Cookie settings&rdquo; at the bottom of the website.</p>
      <h3>What we do not collect</h3>
      <p>We do not ask for or store Aadhaar, PAN or other ID numbers, your precise location, your contacts, recordings of your voice or camera, or your card, UPI or bank details.</p>

      <h2>2. Why we use it</h2>
      <ul>
        <li>To create and run your account and save your progress across devices.</li>
        <li>To provide lessons, tests, live classes, private sessions and certificates.</li>
        <li>To process payments, unlock what you paid for, and handle refunds.</li>
        <li>To reply to your questions and send important service messages (for example sign-in codes, booking details or changes to classes).</li>
        <li>To keep the service secure, prevent misuse and meet our legal and tax obligations.</li>
        <li>To understand, in aggregate, how the course is used so we can improve it.</li>
      </ul>
      <p>We use your data on the basis of your consent and to provide the service you asked for. You can withdraw consent at any time (see section 6); some features need your data to work, so we may then have to close your account.</p>

      <h2>3. Who we share it with</h2>
      <p>We share only what is needed with trusted service providers who process data on our behalf:</p>
      <ul>
        <li><strong>Hosting and database providers</strong>: to run the website and app and keep your account secure.</li>
        <li><strong>A payment gateway</strong>: to process your payments.</li>
        <li><strong>A video meeting service</strong>: for live online classes (when you join a class, that service&rsquo;s terms also apply).</li>
        <li><strong>Email services</strong>: to send sign-in codes and service emails, and to deliver messages you send to {SITE.email}.</li>
        <li><strong>Our trainers</strong>: they see your name, contact details and progress to teach you.</li>
      </ul>
      <p>We may also disclose data when the law requires it, for example to a court or government authority. We never sell or rent your personal data.</p>
      <p>Some providers store data on servers outside India. When they do, we rely on their security measures and contractual protections, and transfers follow Indian law.</p>

      <h2>4. How long we keep it</h2>
      <ul>
        <li>Account and learning data: while your account is open. When you ask us to delete your account, we delete it within 30 days.</li>
        <li>Payment and invoice records: as long as tax and accounting law requires (generally up to 8 years), even after the account is deleted.</li>
        <li>Website enquiries: up to 2 years, unless you ask us to delete them sooner.</li>
      </ul>

      <h2>5. How we protect it</h2>
      <p>Data is sent over encrypted connections (HTTPS) and stored with providers that use industry-standard security. Passwords are hashed. Access inside our team is limited by role: students can only see their own data, and only trainers and the owner can see student records. No system is perfectly secure, but we work to protect your data and will inform you and the authorities of a breach as the law requires.</p>

      <h2>6. Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>give you a summary of the personal data we hold about you;</li>
        <li>correct or update it (you can change most of it yourself in Settings);</li>
        <li>delete your account and data;</li>
        <li>withdraw your consent;</li>
        <li>nominate another person to exercise these rights if you are unable to.</li>
      </ul>
      <p>Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We will reply within 30 days. If you are not satisfied, you may complain to the Data Protection Board of India.</p>

      <h2>7. Children</h2>
      <p>SpeakEasy is meant for learners aged 18 and over. If you are under 18, a parent or legal guardian must create the account or give consent, and we will not knowingly track or target advertising at children.</p>

      <h2>8. Grievance officer</h2>
      <p>For any concern about your personal data, write to our Grievance Officer at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We acknowledge complaints within 48 hours and resolve them within 30 days.</p>

      <h2>9. Changes to this policy</h2>
      <p>We may update this policy. We will change the date at the top, and for important changes we will tell you by email or in the app. Please also read our <Link href="/terms">Terms &amp; Conditions</Link>.</p>
    </LegalPage>
  );
}
