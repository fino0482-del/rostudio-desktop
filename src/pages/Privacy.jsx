import React from 'react'
import Footer from '../components/Footer'

export default function Privacy() {
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-12">Last updated: February 8, 2026</p>

        <div className="prose prose-invert max-w-none space-y-8">
          <Section title="1. Introduction">
            RoStudio ("rostud.io") is operated by Onbaby LLC. This Privacy Policy explains what data we collect,
            how we use it, and your rights regarding your information. We are committed to protecting your privacy
            and handling your data transparently.
          </Section>

          <Section title="2. Information We Collect">
            <h3 className="text-base font-medium text-white mb-2 mt-4">Account Information</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Email address, display name, profile picture (via Google or Roblox OAuth)</li>
              <li>Roblox user ID and username (if you link your Roblox account)</li>
              <li>Subscription status and billing information (processed by Stripe; we do not store full card details)</li>
            </ul>

            <h3 className="text-base font-medium text-white mb-2 mt-4">Usage Data</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Chat messages and prompts sent to the AI agent</li>
              <li>Generated code outputs</li>
              <li>Project metadata (script names, hierarchy structure synced via the plugin)</li>
              <li>Daily generation counts and usage metrics</li>
            </ul>

            <h3 className="text-base font-medium text-white mb-2 mt-4">Technical Data</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>IP address, browser type, device information</li>
              <li>Plugin session tokens and connection metadata</li>
              <li>Error logs and performance data</li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <ul className="list-disc list-inside space-y-2 text-gray-400">
              <li><strong className="text-gray-300">Provide the service:</strong> Process your prompts through AI models, sync code with Roblox Studio, manage your projects and chat history</li>
              <li><strong className="text-gray-300">Authentication:</strong> Verify your identity and manage account access via Auth0</li>
              <li><strong className="text-gray-300">Usage enforcement:</strong> Track generation counts to enforce free-tier limits and prevent abuse</li>
              <li><strong className="text-gray-300">Improve the platform:</strong> Analyze aggregated, anonymized usage patterns to improve AI quality and user experience</li>
              <li><strong className="text-gray-300">Communication:</strong> Send transactional emails (welcome, usage alerts, security notices)</li>
            </ul>
          </Section>

          <Section title="4. AI Processing">
            Your prompts and project data are sent to third-party AI providers (including Google and Anthropic
            via OpenRouter) for code generation. Key points:
            <ul className="list-disc list-inside space-y-2 text-gray-400 mt-3">
              <li>AI providers process your data to generate responses and do not use it to train their models</li>
              <li>We send only the minimum context necessary (recent chat messages, relevant script contents)</li>
              <li>We do not sell your prompts or generated content to third parties</li>
            </ul>
          </Section>

          <Section title="5. Data Storage & Security">
            <ul className="list-disc list-inside space-y-2 text-gray-400">
              <li>Data is stored in a PostgreSQL database hosted by a managed cloud provider</li>
              <li>All data in transit is encrypted via TLS/HTTPS</li>
              <li>Plugin session tokens are stored as hashed values</li>
              <li>Authentication is handled by Auth0, a SOC 2 Type II certified provider</li>
              <li>We implement rate limiting and input validation to protect against abuse</li>
            </ul>
          </Section>

          <Section title="6. Cookies & Local Storage">
            We use cookies and browser storage for:
            <ul className="list-disc list-inside space-y-2 text-gray-400 mt-3">
              <li><strong className="text-gray-300">Authentication cookies:</strong> Maintain your login session (essential, set by Auth0)</li>
              <li><strong className="text-gray-300">Preference storage:</strong> Remember UI settings like theme and cookie consent (localStorage)</li>
            </ul>
            <p className="text-gray-400 mt-3">
              We do not use advertising or third-party tracking cookies. You can clear cookies at any time
              through your browser settings, though this will log you out.
            </p>
          </Section>

          <Section title="7. Third-Party Services">
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-2 pr-4 text-gray-300 font-medium">Service</th>
                    <th className="text-left py-2 pr-4 text-gray-300 font-medium">Purpose</th>
                    <th className="text-left py-2 text-gray-300 font-medium">Data Shared</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-white/5">
                    <td className="py-2 pr-4">Auth0</td>
                    <td className="py-2 pr-4">Authentication</td>
                    <td className="py-2">Email, name, login events</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2 pr-4">OpenRouter</td>
                    <td className="py-2 pr-4">AI model routing</td>
                    <td className="py-2">Chat prompts, script context</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2 pr-4">Roblox OAuth</td>
                    <td className="py-2 pr-4">Account linking</td>
                    <td className="py-2">Roblox user profile</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Database host</td>
                    <td className="py-2 pr-4">Data storage</td>
                    <td className="py-2">All platform data</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="8. Data Retention">
            <ul className="list-disc list-inside space-y-2 text-gray-400">
              <li>Account data is retained while your account is active</li>
              <li>Chat history and project data are retained until you delete them or your account</li>
              <li>Usage metrics may be retained in anonymized, aggregated form after account deletion</li>
              <li>We delete your personal data within 30 days of account deletion, except where retention is required by law</li>
            </ul>
          </Section>

          <Section title="9. Your Rights">
            Depending on your location, you may have the right to:
            <ul className="list-disc list-inside space-y-2 text-gray-400 mt-3">
              <li>Access the personal data we hold about you</li>
              <li>Correct inaccurate personal data</li>
              <li>Delete your account and associated data</li>
              <li>Export your data in a portable format</li>
              <li>Unlink your Roblox account at any time from settings</li>
              <li>Revoke plugin sessions at any time from settings</li>
            </ul>
            <p className="text-gray-400 mt-3">
              To exercise these rights, visit your account settings or contact us at the email below.
            </p>
          </Section>

          <Section title="10. Children's Privacy">
            RoStudio is not intended for children under 13. We do not knowingly collect data from children
            under 13. If we become aware that we have collected such data, we will delete it promptly.
            Users aged 13-17 must have parental or guardian consent to use the service.
          </Section>

          <Section title="11. Changes to This Policy">
            We may update this Privacy Policy from time to time. We will notify you of material changes via
            email or an in-app notice. The "Last updated" date at the top reflects the most recent revision.
          </Section>

          <Section title="12. Contact Us">
            <p className="text-gray-400">
              For privacy-related questions or requests, contact us at{' '}
              <a href="mailto:privacy@rostud.io" className="text-purple-400 hover:text-purple-300">
                privacy@rostud.io
              </a>
            </p>
          </Section>
        </div>
      </div>
      <Footer />
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <div className="text-gray-400 leading-relaxed">{children}</div>
    </div>
  )
}
