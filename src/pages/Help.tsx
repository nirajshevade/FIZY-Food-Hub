import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Search, ShoppingBag, CreditCard, Truck, Users, HelpCircle } from "lucide-react";
import { useState } from "react";

const Help = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { icon: ShoppingBag, title: "Orders", description: "Track and manage your orders" },
    { icon: CreditCard, title: "Payments", description: "Payment methods and billing" },
    { icon: Truck, title: "Delivery", description: "Delivery times and tracking" },
    { icon: Users, title: "Account", description: "Manage your account settings" },
  ];

  const faqs = [
    {
      category: "Orders",
      questions: [
        {
          q: "How do I place an order?",
          a: "Browse restaurants, add items to your cart, and proceed to checkout. Enter your delivery address and payment details to complete your order.",
        },
        {
          q: "Can I modify my order after placing it?",
          a: "You can modify your order within 5 minutes of placing it. Go to Orders, select your active order, and click 'Modify Order'. After 5 minutes, please contact support.",
        },
        {
          q: "How do I cancel an order?",
          a: "Go to your Orders page, find the order you want to cancel, and click 'Cancel Order'. Cancellations are free if done before the restaurant starts preparing your food.",
        },
      ],
    },
    {
      category: "Payments",
      questions: [
        {
          q: "What payment methods do you accept?",
          a: "We accept all major credit/debit cards, PayPal, Apple Pay, Google Pay, and cash on delivery in select areas.",
        },
        {
          q: "Is my payment information secure?",
          a: "Yes, we use industry-standard encryption and never store your full card details. All transactions are processed through secure payment gateways.",
        },
        {
          q: "When will I be charged?",
          a: "Your payment is processed immediately when you place your order. For cash on delivery, you pay when you receive your food.",
        },
      ],
    },
    {
      category: "Delivery",
      questions: [
        {
          q: "How long does delivery take?",
          a: "Delivery times vary by restaurant and your location, typically 30-60 minutes. You'll see an estimated delivery time before placing your order.",
        },
        {
          q: "Can I track my delivery?",
          a: "Yes! Once your order is out for delivery, you can track it in real-time on the Orders page. You'll receive notifications at each stage.",
        },
        {
          q: "What if my order is late?",
          a: "If your order is significantly delayed, please contact our support team. We'll investigate and may offer compensation depending on the situation.",
        },
      ],
    },
    {
      category: "Account",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click 'Sign In' in the navigation bar, then select 'Sign Up'. Choose your role (Customer or Restaurant Owner) and fill in your details.",
        },
        {
          q: "I forgot my password. What should I do?",
          a: "Click 'Sign In', then 'Forgot Password'. Enter your email and we'll send you a reset link.",
        },
        {
          q: "How do I update my delivery address?",
          a: "Go to your account settings and update your saved addresses. You can also enter a new address at checkout.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center">Help Center</h1>
          <p className="text-xl text-muted-foreground text-center mb-8">
            Find answers to your questions
          </p>

          <div className="relative mb-12">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search for help..."
              className="pl-10 h-12 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {categories.map((category, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Frequently Asked Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {faqs.map((category, categoryIndex) => (
                <div key={categoryIndex} className="mb-6 last:mb-0">
                  <h3 className="font-bold text-lg mb-3">{category.category}</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`}>
                        <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <h3 className="text-xl font-bold mb-4">Still need help?</h3>
            <p className="text-muted-foreground mb-6">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Help;
