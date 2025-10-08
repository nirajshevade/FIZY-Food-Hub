import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last updated: January 2024</p>

          <Card className="mb-6">
            <CardContent className="p-6 space-y-6">
              <section>
                <h2 className="text-2xl font-bold mb-3">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using Fizy - Food Hub, you accept and agree to be bound by these Terms of Service.
                  If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">2. Use of Service</h2>
                <p className="text-muted-foreground mb-3">You agree to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Provide accurate and complete information when creating an account</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Use the service only for lawful purposes</li>
                  <li>Not interfere with or disrupt the service</li>
                  <li>Not attempt to gain unauthorized access to our systems</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">3. Orders and Payments</h2>
                <p className="text-muted-foreground mb-3">
                  When you place an order through Fizy - Food Hub:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>You are making an offer to purchase food items from the restaurant</li>
                  <li>Prices are subject to change without notice</li>
                  <li>Payment is due at the time of order placement</li>
                  <li>We reserve the right to refuse or cancel any order</li>
                  <li>Delivery fees and minimum order amounts may apply</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">4. Cancellations and Refunds</h2>
                <p className="text-muted-foreground mb-3">
                  Cancellation and refund policies:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Orders can be cancelled within 5 minutes of placement at no charge</li>
                  <li>After preparation begins, cancellations may incur fees</li>
                  <li>Refunds are processed within 5-7 business days</li>
                  <li>Issues with food quality should be reported within 24 hours</li>
                  <li>We reserve the right to determine refund eligibility</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">5. Delivery</h2>
                <p className="text-muted-foreground">
                  Delivery times are estimates and may vary based on restaurant preparation time, traffic,
                  and weather conditions. Fizy - Food Hub is not liable for delays beyond our reasonable control.
                  You must be available to receive your order at the specified delivery address.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">6. Restaurant Partners</h2>
                <p className="text-muted-foreground">
                  Fizy - Food Hub acts as an intermediary between customers and restaurants. We are not responsible
                  for the quality, safety, or preparation of food items. Restaurants are independent businesses
                  responsible for their own food preparation and compliance with health regulations.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">7. User Content</h2>
                <p className="text-muted-foreground mb-3">
                  By submitting reviews, ratings, or other content:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>You grant us a license to use, display, and distribute your content</li>
                  <li>You represent that your content is accurate and lawful</li>
                  <li>We reserve the right to remove any content that violates our policies</li>
                  <li>You remain responsible for your content</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">8. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  All content on Fizy - Food Hub, including logos, text, graphics, and software, is our property
                  or our licensors' property and is protected by copyright and trademark laws. You may not
                  use our intellectual property without written permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">9. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  Fizy - Food Hub and its affiliates shall not be liable for any indirect, incidental, special,
                  or consequential damages arising from your use of our services. Our total liability shall
                  not exceed the amount you paid for the specific order in question.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">10. Indemnification</h2>
                <p className="text-muted-foreground">
                  You agree to indemnify and hold harmless Fizy - Food Hub from any claims, damages, or expenses
                  arising from your use of our services, violation of these terms, or infringement of any
                  third-party rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">11. Dispute Resolution</h2>
                <p className="text-muted-foreground">
                  Any disputes arising from these terms or your use of our services shall be resolved through
                  binding arbitration in accordance with the rules of the American Arbitration Association.
                  You waive your right to participate in class action lawsuits.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">12. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these Terms of Service at any time. We will notify users
                  of significant changes. Your continued use of our services after changes constitutes
                  acceptance of the modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">13. Termination</h2>
                <p className="text-muted-foreground">
                  We may suspend or terminate your account at any time for violation of these terms or
                  for any other reason at our discretion. You may also terminate your account at any time
                  through your account settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">14. Contact Information</h2>
                <p className="text-muted-foreground">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <div className="mt-3 text-muted-foreground">
                  <p>Email: legal@foodexpress.com</p>
                  <p>Phone: +1 (555) 123-4567</p>
                  <p>Address: 123 Food Street, New York, NY 10001</p>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Terms;
