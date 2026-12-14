import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaIndustry, FaMapMarkerAlt, FaAward } from 'react-icons/fa'

export default function SojatHeritage() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-nature-50 via-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Regional Heritage
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Sojat GI-Tagged Mehndi & Our Sojat Facility
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Rooted in the rich henna tradition of Sojat, Rajasthan — a region world-renowned for its premium henna cultivation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* GI Heritage Card */}
          <div className="card p-8 md:p-10">
            <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-5">
              <FaAward className="text-primary-600 text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Sojat & The Henna Heritage
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Sojat, a town in the Pali district of Rajasthan, has been a historic center of henna cultivation for generations. The region's climate and soil produce henna leaves known for their deep color and quality, making Sojat synonymous with premium henna in India and beyond.
              </p>
              <p>
                Sojat Mehndi has received the distinction of a <strong>Geographical Indication (GI) Tag</strong> from the Government of India — an acknowledgment of its unique geographical identity and traditional heritage.
              </p>
              <div className="bg-primary-50 rounded-xl p-5 space-y-2">
                <div className="flex items-start gap-3">
                  <FaAward className="text-primary-600 mt-0.5 flex-shrink-0" size={16} />
                  <span className="text-sm text-gray-700">
                    <strong>GI Name:</strong> Sojat Mehndi
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <FaAward className="text-primary-600 mt-0.5 flex-shrink-0" size={16} />
                  <span className="text-sm text-gray-700">
                    <strong>Registration Date:</strong> 14 September 2021
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <FaAward className="text-primary-600 mt-0.5 flex-shrink-0" size={16} />
                  <span className="text-sm text-gray-700">
                    <strong>Registered Applicant:</strong> Mehndi Vyapar Sangh Samiti
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <FaAward className="text-primary-600 mt-0.5 flex-shrink-0" size={16} />
                  <span className="text-sm text-gray-700">
                    <strong>GI Certificate No.:</strong> 372 &nbsp;·&nbsp; <strong>Application No.:</strong> 628
                  </span>
                </div>
              </div>
              <p>
                {COMPANY_INFO.name} sources henna with respect for this tradition. Where our products meet the applicable GI requirements, we are proud to work with <strong>Sojat GI-Tagged Mehndi</strong>.
              </p>
              <p className="text-sm text-gray-500 border-l-4 border-primary-300 pl-4">
                <strong>Note:</strong> Sojat Mehndi is a registered Geographical Indication of the Sojat region. {COMPANY_INFO.name} does not claim to be the GI rights holder or a GI authorized user. GI-tagged designation applies to eligible products that genuinely qualify under the applicable GI requirements.
              </p>
            </div>
          </div>

          {/* Sojat Facility Card */}
          <div className="card p-8 md:p-10">
            <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-5">
              <FaIndustry className="text-primary-600 text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Plant in Sojat, Rajasthan
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Our own manufacturing facility at Sojat City is an integral part of our operations — located in the heart of the henna-growing region, which lets us work closer to our raw material source.
              </p>
              <p>
                At the Sojat facility, we carry out <strong>henna and herbal powder processing</strong> — including drying, grinding, quality inspection, and packaging under controlled conditions.
              </p>
              <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-primary-600 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-700">
                    <strong>Location:</strong> {COMPANY_INFO.plantAddress.location}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <FaLeaf className="text-primary-600 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-700">
                    <strong>Facility Focus:</strong> Henna processing &amp; herbal powder production
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <FaIndustry className="text-primary-600 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-700">
                    <strong>Operations:</strong> Drying, grinding, quality checks, and packaging
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
