import { Mail, Phone, MapPin } from 'lucide-react';
import SocialIconLinks from '@/components/public/SocialIconLinks';
import EnquiryForm from '@/components/public/EnquiryForm';
import PageHeader from '@/components/public/PageHeader';

// Copy: Master Website Content document, Part Eleven.
export default function ContactPage() {
  return (
    <div>
      <PageHeader title="Let&apos;s Start a Conversation.">
        <p>Whether you are interested in our programmes, considering a partnership, seeking to volunteer or looking for ways to support our work, we would be pleased to hear from you.</p>
      </PageHeader>

      <section className="py-14 md:py-16 bg-white dark:bg-background-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-slate-700 dark:text-slate-300 mb-8 text-lg">Contact the relevant team using the details below.</p>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50/70 dark:bg-surface-dark border border-slate-200/80 dark:border-slate-700">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" aria-hidden />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900 dark:text-white mb-0.5 text-sm">General Enquiries</h2>
                    <a href="mailto:info@ytopglobal.org" className="text-slate-600 hover:text-primary text-sm sm:text-base">info@ytopglobal.org</a>
                    <h2 className="font-semibold text-slate-900 dark:text-white mt-3.5 mb-0.5 text-sm">Partnership Enquiries</h2>
                    <a href="mailto:admin@ytopglobal.org" className="text-slate-600 hover:text-primary text-sm sm:text-base">admin@ytopglobal.org</a>
                    <h2 className="font-semibold text-slate-900 dark:text-white mt-3.5 mb-0.5 text-sm">Programme Enquiries</h2>
                    <a href="mailto:info@ytopglobal.org" className="text-slate-600 hover:text-primary text-sm sm:text-base">info@ytopglobal.org</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50/70 dark:bg-surface-dark border border-slate-200/80 dark:border-slate-700">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" aria-hidden />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900 dark:text-white mb-1 text-sm">Telephone</h2>
                    <a href="tel:+2348100218117" className="block text-slate-600 hover:text-primary text-sm sm:text-base">+234 810 021 8117</a>
                    <a href="tel:+46727702361" className="block text-slate-600 hover:text-primary text-sm sm:text-base">+46 72 770 2361</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50/70 dark:bg-surface-dark border border-slate-200/80 dark:border-slate-700">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" aria-hidden />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900 dark:text-white mb-1 text-sm">Head office</h2>
                    <p className="text-slate-600 text-sm sm:text-base">
                      H6, Omole line 4, Omisore Street<br />
                      Modakeke, Osun State, Nigeria
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-6 bg-slate-50/70 rounded-2xl border border-slate-200/80 dark:bg-surface-dark/50">
                <h2 className="font-semibold text-slate-900 dark:text-white mb-4 text-sm">Follow Us</h2>
                <SocialIconLinks variant="contact" />
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-sm p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700 self-start">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-1">Have a question or proposal?</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm sm:text-base">Complete the form below, and our team will review your enquiry.</p>
              <EnquiryForm
                formType="CONTACT"
                submitLabel="Submit Enquiry"
                confirmation="Thank you for contacting YTOP Global. Your enquiry has been submitted. Our team will review your message and respond through the contact information you provided."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
