import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, MapPin, Briefcase, Camera, CheckCircle, ArrowRight, ArrowLeft, Plus, X, Shield } from "lucide-react";
import { cn } from "@/src/lib/utils";

const STEPS = ["Personal Info", "Skills & Experience", "Verification"];

export default function WorkerProfileSetup() {
  const [currentStep, setCurrentStep] = useState(0);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-3xl text-secondary mb-2">Complete Your Profile</h1>
        <p className="text-muted">Tell us more about yourself to start getting bookings.</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between mb-4">
          {STEPS.map((step, i) => (
            <div key={step} className="flex flex-col items-center gap-2">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all border-2",
                i <= currentStep ? "bg-primary text-white border-primary" : "bg-white text-muted border-gray-100"
              )}>
                {i < currentStep ? <CheckCircle size={20} /> : i + 1}
              </div>
              <span className={cn("text-[10px] font-bold uppercase tracking-wider", i <= currentStep ? "text-secondary" : "text-muted")}>
                {step}
              </span>
            </div>
          ))}
        </div>
        <div className="h-1 bg-gray-100 rounded-full relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
            className="absolute top-0 left-0 h-full bg-primary rounded-full"
          />
        </div>
      </div>

      <div className="qhr-card p-8">
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex flex-col items-center mb-8">
                <div className="relative group cursor-pointer">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-4 border-white shadow-md overflow-hidden">
                    <User size={40} className="text-muted" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white">
                    <Camera size={16} />
                  </div>
                </div>
                <p className="text-xs font-bold text-primary mt-4 uppercase tracking-wider">Upload Photo</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Bio</label>
                  <textarea 
                    placeholder="Tell seekers about your experience and work ethic..." 
                    className="w-full bg-background border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-primary transition-colors min-h-[120px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-secondary uppercase tracking-wider">City</label>
                    <input type="text" placeholder="New Delhi" className="w-full bg-background border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-secondary uppercase tracking-wider">Pincode</label>
                    <input type="text" placeholder="110001" className="w-full bg-background border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Years of Experience</label>
                <div className="flex gap-3">
                  {[1, 2, 3, 5, "8+"].map((year) => (
                    <button key={year} className="flex-1 py-3 rounded-xl border border-gray-100 font-bold text-secondary hover:border-primary hover:text-primary transition-all">
                      {year}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Your Skills</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Add a skill (e.g. AC Repair)" 
                    className="flex-1 bg-background border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-primary transition-colors"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addSkill()}
                  />
                  <button 
                    onClick={addSkill}
                    className="bg-secondary text-white p-3 rounded-xl hover:brightness-110"
                  >
                    <Plus size={24} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2">
                      {skill}
                      <button onClick={() => removeSkill(skill)} className="hover:text-secondary">
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                  {skills.length === 0 && <p className="text-xs text-muted italic">No skills added yet.</p>}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="p-6 bg-accent/5 border border-dashed border-accent/30 rounded-2xl text-center space-y-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto text-accent">
                  <Shield size={32} />
                </div>
                <h3 className="text-lg font-bold text-secondary">Identity Verification</h3>
                <p className="text-sm text-muted">Please upload a clear photo of your ID proof (Aadhar, PAN, or Voter ID).</p>
                <button className="qhr-btn-secondary py-3 px-8 text-sm bg-accent text-white border-none">
                  Upload ID Proof
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <CheckCircle size={18} className="text-accent" />
                  </div>
                  <p className="text-sm text-muted">I agree that all information provided is accurate and truthful.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <CheckCircle size={18} className="text-accent" />
                  </div>
                  <p className="text-sm text-muted">I understand that my profile will be reviewed by the admin team before going live.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between mt-12 pt-8 border-t border-gray-50">
          <button 
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="flex items-center gap-2 text-sm font-bold text-muted hover:text-secondary disabled:opacity-0 transition-all"
          >
            <ArrowLeft size={18} /> Back
          </button>
          <button 
            onClick={() => {
              if (currentStep < STEPS.length - 1) {
                setCurrentStep(currentStep + 1);
              } else {
                alert("Profile submitted for review!");
              }
            }}
            className="qhr-btn-primary py-3 px-8 text-sm flex items-center gap-2"
          >
            {currentStep === STEPS.length - 1 ? "Submit Profile" : "Continue"} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
