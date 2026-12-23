import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { calculateLeadScore, getLeadAction, type LeadData } from '../../lib/lead-scoring';
import { externalLinks } from '../../data/content';
import { CheckCircle2, AlertCircle, Calendar, ArrowRight, ArrowLeft } from 'lucide-react';

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<LeadData & { name: string; email: string; company: string }>>({
    name: '',
    email: '',
    company: '',
    companySize: 50,
    industry: 'Tech',
    hiringVolume: 5,
    interestInAI: false,
    urgencyDays: 30,
    budgetGBP: 10000,
  });

  const [score, setScore] = useState<number | null>(null);
  const [action, setAction] = useState<'BOOK' | 'NURTURE' | 'ARCHIVE' | null>(null);

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalScore = calculateLeadScore(formData as LeadData);
    const finalAction = getLeadAction(finalScore);
    setScore(finalScore);
    setAction(finalAction);
    setStep(4);
  };

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-brand-slate-100">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-brand-slate-900">Project Discovery</h3>
          <span className="text-sm font-medium text-brand-slate-400">Step {step} of 4</span>
        </div>
        <div className="w-full bg-brand-slate-100 h-2 rounded-full overflow-hidden">
          <motion.div
            className="bg-brand-amber-500 h-full"
            initial={{ width: '25%' }}
            animate={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-brand-slate-900">Full Name</label>
              <input
                id="name"
                className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 outline-none"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-brand-slate-900">Work Email</label>
              <input
                id="email"
                type="email"
                className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 outline-none"
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('email', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="company" className="block text-sm font-medium text-brand-slate-900">Company Name</label>
              <input
                id="company"
                className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 outline-none"
                placeholder="Acme Inc."
                value={formData.company}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('company', e.target.value)}
              />
            </div>
            <button className="w-full mt-4 bg-brand-slate-900 text-white py-2 rounded-lg font-medium hover:bg-brand-slate-800" onClick={handleNext} disabled={!formData.name || !formData.email}>
              Continue <ArrowRight className="inline ml-2 w-4 h-4" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="industry" className="block text-sm font-medium text-brand-slate-900">Industry</label>
              <select
                id="industry"
                className="w-full h-10 px-3 py-2 bg-white border border-brand-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-amber-500"
                value={formData.industry}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => updateField('industry', e.target.value)}
              >
                <option value="Tech">Technology</option>
                <option value="Finance">Finance</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Recruitment">Recruitment</option>
                <option value="Legal">Legal</option>
                <option value="Consulting">Consulting</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="companySize" className="block text-sm font-medium text-brand-slate-900">Company Size (Employees)</label>
              <input
                id="companySize"
                type="number"
                className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 outline-none"
                value={formData.companySize}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('companySize', parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="hiringVolume" className="block text-sm font-medium text-brand-slate-900">Annual Hiring Volume</label>
              <input
                id="hiringVolume"
                type="number"
                className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 outline-none"
                value={formData.hiringVolume}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('hiringVolume', parseInt(e.target.value))}
              />
            </div>
            <div className="flex gap-4 mt-6">
              <button className="flex-1 py-2 border border-brand-slate-200 rounded-lg text-brand-slate-700" onClick={handleBack}>
                <ArrowLeft className="inline mr-2 w-4 h-4" /> Back
              </button>
              <button className="flex-1 py-2 bg-brand-slate-900 text-white rounded-lg" onClick={handleNext}>
                Continue <ArrowRight className="inline ml-2 w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="budget" className="block text-sm font-medium text-brand-slate-900">Estimated Annual Budget (\u00a3)</label>
              <input
                id="budget"
                type="number"
                className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 outline-none"
                value={formData.budgetGBP}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('budgetGBP', parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="urgency" className="block text-sm font-medium text-brand-slate-900">Launch Urgency (Days)</label>
              <input
                id="urgency"
                type="number"
                className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 outline-none"
                value={formData.urgencyDays}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('urgencyDays', parseInt(e.target.value))}
              />
            </div>
            <div className="flex items-center space-x-2 py-4">
              <input
                type="checkbox"
                id="ai-interest"
                className="w-4 h-4 text-brand-amber-500 border-brand-slate-300 rounded focus:ring-brand-amber-500"
                checked={formData.interestInAI}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField('interestInAI', e.target.checked)}
              />
              <label htmlFor="ai-interest" className="cursor-pointer text-sm text-brand-slate-700">I am interested in AI & Automation solutions</label>
            </div>
            <div className="flex gap-4 mt-6">
              <button className="flex-1 py-2 border border-brand-slate-200 rounded-lg text-brand-slate-700" onClick={handleBack}>
                <ArrowLeft className="inline mr-2 w-4 h-4" /> Back
              </button>
              <button className="flex-1 py-2 bg-brand-amber-500 text-white rounded-lg" onClick={handleSubmit}>
                Get Results <ArrowRight className="inline ml-2 w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-4"
          >
            {action === 'BOOK' ? (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-brand-slate-900">Priority Match!</h3>
                  <p className="text-brand-slate-600">
                    Based on your requirements, you are a perfect fit for our premium automation services.
                  </p>
                </div>
                <a href={externalLinks.booking} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-brand-amber-500 text-white rounded-lg font-medium text-lg">
                  <Calendar className="inline mr-2 w-5 h-5" /> Book 30-Min Strategy Call
                </a>
              </div>
            ) : action === 'NURTURE' ? (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-10 h-10 text-blue-600" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-brand-slate-900">Request Received</h3>
                  <p className="text-brand-slate-600">
                    Thank you for your interest! Our team will reach out within 24-48 hours.
                  </p>
                </div>
                <button className="w-full py-2 border border-brand-slate-200 rounded-lg text-brand-slate-700" onClick={() => setStep(1)}>
                  Start Over
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-brand-slate-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-10 h-10 text-brand-slate-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-brand-slate-900">Application Stored</h3>
                  <p className="text-brand-slate-600">
                    We've received your request and will hold your details in our archive for future review.
                  </p>
                </div>
                <button className="w-full py-2 border border-brand-slate-200 rounded-lg text-brand-slate-700" onClick={() => setStep(1)}>
                  Return to Home
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
