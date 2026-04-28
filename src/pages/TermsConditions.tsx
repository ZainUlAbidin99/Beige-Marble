import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";

export default function TermsConditions() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-12 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
              Terms & Conditions
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Last Updated: January 2025
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Agreement to Terms</h2>
                <p className="text-muted-foreground mb-4">
                  By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use this website.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Products and Services</h2>
                <p className="text-muted-foreground mb-4">
                  We reserve the right to:
                </p>
                <ul className="space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Modify or discontinue products without prior notice</li>
                  <li>Limit quantities of any products or services</li>
                  <li>Refuse service to anyone for any reason at any time</li>
                  <li>Change product specifications and pricing</li>
                  <li>Correct errors in product descriptions or pricing</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Pricing and Payment</h2>
                <p className="text-muted-foreground mb-4">
                  All prices are subject to change without notice. Payment terms:
                </p>
                <ul className="space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Prices quoted are in USD unless otherwise specified</li>
                  <li>Payment is required before shipment unless credit terms are agreed</li>
                  <li>Additional fees may apply for custom orders</li>
                  <li>Taxes and shipping costs are calculated separately</li>
                  <li>Deposits may be required for large orders</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Orders and Delivery</h2>
                <p className="text-muted-foreground mb-4">
                  Order processing and delivery terms:
                </p>
                <ul className="space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Order confirmation does not guarantee product availability</li>
                  <li>Delivery times are estimates and not guaranteed</li>
                  <li>Risk of loss transfers upon delivery to the carrier</li>
                  <li>Inspection of goods should be done upon delivery</li>
                  <li>Custom orders may have extended lead times</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Returns and Refunds</h2>
                <p className="text-muted-foreground mb-4">
                  Return policy guidelines:
                </p>
                <ul className="space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Defective products must be reported within 7 days of delivery</li>
                  <li>Custom orders and cut materials are non-returnable</li>
                  <li>Return shipping costs are the responsibility of the customer</li>
                  <li>Refunds will be processed within 14 business days of return receipt</li>
                  <li>Natural variations in marble are not considered defects</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Product Variations</h2>
                <p className="text-muted-foreground mb-4">
                  Natural stone characteristics:
                </p>
                <ul className="space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Marble is a natural product with inherent variations</li>
                  <li>Color, veining, and pattern will vary from piece to piece</li>
                  <li>Sample images are representative, not exact matches</li>
                  <li>We recommend viewing physical samples before ordering</li>
                  <li>Slight variations in finish are normal</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Warranties</h2>
                <p className="text-muted-foreground mb-4">
                  Product warranties and disclaimers:
                </p>
                <ul className="space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Products are warranted against manufacturing defects only</li>
                  <li>Warranty does not cover improper installation or maintenance</li>
                  <li>Natural characteristics are not covered by warranty</li>
                  <li>Installation should be performed by qualified professionals</li>
                  <li>Implied warranties are limited to the extent permitted by law</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Limitation of Liability</h2>
                <p className="text-muted-foreground mb-4">
                  We shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the products or services. Our total liability shall not exceed the purchase price of the product.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Intellectual Property</h2>
                <p className="text-muted-foreground mb-4">
                  All content on this website, including text, graphics, logos, and images, is the property of Beige Marble and is protected by copyright and trademark laws. Unauthorized use is prohibited.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Governing Law</h2>
                <p className="text-muted-foreground mb-4">
                  These terms shall be governed by and construed in accordance with applicable laws. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the competent courts.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Contact Information</h2>
                <p className="text-muted-foreground mb-4">
                  For questions about these Terms & Conditions, please contact us:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Email: legal@beigemarble.com</li>
                  <li>Phone: +971506124240</li>
                  <li>Business Hours: Monday - Friday, 9:00 AM - 6:00 PM</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
