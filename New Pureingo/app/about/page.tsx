import Image from 'next/image';
import { Heart, Target, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-green-50 to-emerald-50 py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Story
            </h1>
            <p className="text-lg text-gray-600">
              Born from a passion for fresh, quality produce and a commitment to supporting local farmers,
              Pureingo has grown from a small idea to a trusted brand serving households across India.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative aspect-square max-w-md mx-auto">
              <Image
                src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=800&h=800&fit=crop"
                alt="Fresh vegetables at local farm"
                fill
                className="object-cover rounded-3xl shadow-2xl"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Rooted in Tradition, Focused on Quality
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Pureingo started with a simple vision: to bring farm-fresh, quality groceries directly to
                Indian households. We noticed that while urbanization was changing how we live, our
                connection to fresh, locally-sourced produce was fading.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our founders, having grown up in farming communities, understood the value of fresh
                produce and the hard work that goes into growing it. They set out to create a bridge
                between local farmers and urban consumers.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, Pureingo partners with hundreds of local farmers across India, ensuring fair
                prices for their produce while delivering quality groceries to thousands of happy
                customers.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Supporting Local Farmers
              </h2>
              <p className="text-gray-600 leading-relaxed">
                At Pureingo, we believe that quality starts at the source. We work directly with local
                farmers, cutting out middlemen and ensuring they receive fair compensation for their
                hard work.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our farmers follow sustainable farming practices, growing produce without harmful
                pesticides and chemicals. This not only ensures you get the healthiest products but
                also protects our environment for future generations.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div>
                  <div className="text-3xl font-bold text-primary-600 mb-2">200+</div>
                  <div className="text-gray-600">Partner Farmers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
                  <div className="text-gray-600">Villages Supported</div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 relative aspect-square max-w-md mx-auto">
              <Image
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=800&fit=crop"
                alt="Local farmer working in field"
                fill
                className="object-cover rounded-3xl shadow-2xl"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Vision
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Driving positive change in how Indians access their daily needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide every Indian household with access to fresh, high-quality groceries and daily
                essentials at affordable prices, while supporting local farmers and promoting sustainable
                agriculture.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become India's most trusted and loved brand for groceries and daily needs, known for
                our commitment to quality, freshness, and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌱</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Freshness</h3>
              <p className="text-gray-600">
                We guarantee the freshness of every product we deliver.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Trust</h3>
              <p className="text-gray-600">
                Building lasting relationships through honest business practices.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💚</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sustainability</h3>
              <p className="text-gray-600">
                Committed to environmentally responsible practices.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⭐</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quality</h3>
              <p className="text-gray-600">
                Never compromising on the quality of our products.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-green-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-green-100">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-green-100">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
