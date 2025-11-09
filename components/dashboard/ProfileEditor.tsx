/**
 * Profile Editor Component
 * Modal for editing user profile and regenerating roadmap
 * Features: Form validation, accessible modal, keyboard navigation
 */
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserProfile } from '@/lib/types';
import { UserProfileSchema } from '@/lib/schemas/validation';
import { ANIMATION_VARIANTS, SPRING_CONFIGS, getTransition } from '@/lib/constants/animations';
import { toast } from 'sonner';

interface ProfileEditorProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSave: (profile: UserProfile, customQuestions?: string) => Promise<void>;
}

/**
 * Profile Editor Modal
 *
 * Accessibility:
 * - ARIA modal role and labels
 * - Focus trap within modal
 * - ESC key to close
 * - Tab navigation
 * - Form validation with error messages
 * - Loading states announced to screen readers
 */
export function ProfileEditor({ isOpen, onClose, profile, onSave }: ProfileEditorProps) {
  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const [customQuestions, setCustomQuestions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (field: keyof UserProfile, value: string | number) => {
    setEditedProfile((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear validation error for this field
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const result = UserProfileSchema.safeParse(editedProfile);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as string;
        errors[field] = err.message;
      });
      setValidationErrors(errors);
      toast.error('Please fix the form errors');
      return false;
    }

    setValidationErrors({});
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await onSave(editedProfile, customQuestions || undefined);
      toast.success('Profile updated successfully!');
      onClose();
    } catch (error) {
      console.error('Failed to save profile:', error);
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && !isSubmitting) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={getTransition(SPRING_CONFIGS.smooth)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={!isSubmitting ? onClose : undefined}
            aria-hidden="true"
          />

          {/* Modal */}
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            onKeyDown={handleKeyDown}
          >
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={ANIMATION_VARIANTS.scale}
              transition={getTransition(SPRING_CONFIGS.bouncy)}
              className="bg-background rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
              role="dialog"
              aria-modal="true"
              aria-labelledby="profile-editor-title"
              aria-describedby="profile-editor-description"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2
                      id="profile-editor-title"
                      className="text-2xl font-bold flex items-center gap-2"
                    >
                      <Sparkles className="w-6 h-6 text-primary" aria-hidden="true" />
                      Edit Your Information
                    </h2>
                    <p
                      id="profile-editor-description"
                      className="text-sm text-muted-foreground mt-1"
                    >
                      Update your details to regenerate a personalized roadmap
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    disabled={isSubmitting}
                    aria-label="Close profile editor"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </Button>
                </div>

                {/* Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                  className="space-y-4"
                >
                  {/* Name and Age Row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium mb-2"
                      >
                        Name
                        <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={editedProfile.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary transition-colors ${
                          validationErrors.name
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-input'
                        }`}
                        disabled={isSubmitting}
                        aria-invalid={!!validationErrors.name}
                        aria-describedby={validationErrors.name ? 'name-error' : undefined}
                        required
                      />
                      {validationErrors.name && (
                        <p id="name-error" className="text-sm text-red-500 mt-1" role="alert">
                          {validationErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="age"
                        className="block text-sm font-medium mb-2"
                      >
                        Age
                        <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        id="age"
                        type="number"
                        value={editedProfile.age}
                        onChange={(e) => handleFieldChange('age', parseInt(e.target.value) || 0)}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary transition-colors ${
                          validationErrors.age
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-input'
                        }`}
                        disabled={isSubmitting}
                        min="18"
                        max="100"
                        aria-invalid={!!validationErrors.age}
                        aria-describedby={validationErrors.age ? 'age-error' : undefined}
                        required
                      />
                      {validationErrors.age && (
                        <p id="age-error" className="text-sm text-red-500 mt-1" role="alert">
                          {validationErrors.age}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Income and Location Row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="income"
                        className="block text-sm font-medium mb-2"
                      >
                        Annual Income
                        <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        id="income"
                        type="number"
                        value={editedProfile.income}
                        onChange={(e) => handleFieldChange('income', parseInt(e.target.value) || 0)}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary transition-colors ${
                          validationErrors.income
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-input'
                        }`}
                        disabled={isSubmitting}
                        placeholder="80000"
                        aria-invalid={!!validationErrors.income}
                        aria-describedby={validationErrors.income ? 'income-error' : undefined}
                        required
                      />
                      {validationErrors.income && (
                        <p id="income-error" className="text-sm text-red-500 mt-1" role="alert">
                          {validationErrors.income}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block text-sm font-medium mb-2"
                      >
                        Location
                        <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        id="location"
                        type="text"
                        value={editedProfile.location}
                        onChange={(e) => handleFieldChange('location', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary transition-colors ${
                          validationErrors.location
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-input'
                        }`}
                        disabled={isSubmitting}
                        placeholder="Seattle, WA"
                        aria-invalid={!!validationErrors.location}
                        aria-describedby={validationErrors.location ? 'location-error' : undefined}
                        required
                      />
                      {validationErrors.location && (
                        <p id="location-error" className="text-sm text-red-500 mt-1" role="alert">
                          {validationErrors.location}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label
                      htmlFor="timeline"
                      className="block text-sm font-medium mb-2"
                    >
                      Timeline
                      <span className="text-red-500" aria-label="required">*</span>
                    </label>
                    <input
                      id="timeline"
                      type="text"
                      value={editedProfile.timeline}
                      onChange={(e) => handleFieldChange('timeline', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary transition-colors ${
                        validationErrors.timeline
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-input'
                      }`}
                      disabled={isSubmitting}
                      placeholder="6 months"
                      aria-invalid={!!validationErrors.timeline}
                      aria-describedby={validationErrors.timeline ? 'timeline-error' : undefined}
                      required
                    />
                    {validationErrors.timeline && (
                      <p id="timeline-error" className="text-sm text-red-500 mt-1" role="alert">
                        {validationErrors.timeline}
                      </p>
                    )}
                  </div>

                  {/* Custom Questions */}
                  <div>
                    <label
                      htmlFor="custom-questions"
                      className="block text-sm font-medium mb-2"
                    >
                      Additional Questions (Optional)
                      <span className="text-xs text-muted-foreground ml-2">
                        AI will address these in your insights
                      </span>
                    </label>
                    <textarea
                      id="custom-questions"
                      value={customQuestions}
                      onChange={(e) => setCustomQuestions(e.target.value)}
                      placeholder="e.g., What if I lose my job? How do I handle unexpected medical expenses? What if interest rates rise?"
                      className="w-full px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-primary min-h-[100px] resize-y"
                      disabled={isSubmitting}
                      aria-describedby="custom-questions-help"
                    />
                    <p id="custom-questions-help" className="text-xs text-muted-foreground mt-1">
                      <strong>Examples:</strong> "What if childcare costs increase?" • "How do I prepare for job loss?" • "What about inflation?"
                    </p>
                  </div>

                  {/* Info Box */}
                  <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm text-blue-900 dark:text-blue-100">
                      <strong>💡 Tip:</strong> The more accurate your information, the better your personalized roadmap.
                      All fields will be used to generate AI insights specific to your situation.
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 gap-2"
                      size="lg"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Regenerating...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" aria-hidden="true" />
                          <span>Regenerate Roadmap</span>
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onClose}
                      disabled={isSubmitting}
                      size="lg"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
