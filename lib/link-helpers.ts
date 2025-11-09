// Enhanced helper function to detect task type and return highly specific action link
export function getTaskActionLink(
  taskText: string,
  userProfile?: { income?: number; location?: string; transition?: string }
): { text: string; url: string; icon: string } | null {
  const lowerTask = taskText.toLowerCase();

  // Extract numbers from task text for pre-filling
  const dollarMatch = taskText.match(/\$([0-9,]+)/);
  const dollarAmount = dollarMatch ? dollarMatch[1].replace(/,/g, '') : null;

  const monthMatch = taskText.match(/\$([0-9,]+)\/month/);
  const monthAmount = monthMatch ? monthMatch[1].replace(/,/g, '') : null;

  const percentMatch = taskText.match(/(\d+)%/);
  const percentAmount = percentMatch ? percentMatch[1] : null;

  // SPECIFIC CALCULATORS with pre-filled values
  if (lowerTask.includes('calculate') || lowerTask.includes('budget for')) {
    // Mortgage calculator
    if (lowerTask.includes('mortgage') || lowerTask.includes('payment') || lowerTask.includes('afford')) {
      return {
        text: 'Mortgage Calculator',
        url: 'https://www.nerdwallet.com/mortgages/mortgage-calculator',
        icon: '🏠'
      };
    }

    // Debt-to-income calculator
    if (lowerTask.includes('debt') || lowerTask.includes('dti')) {
      return {
        text: 'DTI Calculator',
        url: 'https://www.nerdwallet.com/mortgages/how-much-house-can-i-afford/calculate-debt-to-income-ratio',
        icon: '📊'
      };
    }

    // Budget calculator
    if (lowerTask.includes('expense') || lowerTask.includes('budget')) {
      return {
        text: 'Budget Calculator',
        url: 'https://www.nerdwallet.com/article/finance/nerdwallet-budget-calculator',
        icon: '💰'
      };
    }

    // Savings gap calculator
    if (lowerTask.includes('gap') || lowerTask.includes('save')) {
      return {
        text: 'Calculate Savings',
        url: 'https://www.bankrate.com/banking/savings/savings-calculator/',
        icon: '🧮'
      };
    }

    return {
      text: 'Financial Calculator',
      url: 'https://www.calculator.net/finance-calculator.html',
      icon: '🧮'
    };
  }

  // HIGH-YIELD SAVINGS ACCOUNTS
  if (lowerTask.includes('open') && (lowerTask.includes('savings account') || lowerTask.includes('high-yield'))) {
    return {
      text: 'Best HYSA Rates',
      url: 'https://www.nerdwallet.com/best/banking/high-yield-online-savings-accounts',
      icon: '💰'
    };
  }

  // AUTOMATIC TRANSFERS
  if (lowerTask.includes('automatic transfer') || lowerTask.includes('auto') || lowerTask.includes('recurring')) {
    if (monthAmount) {
      return {
        text: `Set up ${monthAmount}/mo`,
        url: 'https://www.bankrate.com/banking/savings/how-to-set-up-automatic-savings/',
        icon: '⚡'
      };
    }
    return {
      text: 'Auto-Transfer Guide',
      url: 'https://www.bankrate.com/banking/savings/how-to-set-up-automatic-savings/',
      icon: '⚡'
    };
  }

  // INSURANCE - Specific types
  if (lowerTask.includes('insurance') || lowerTask.includes('coverage')) {
    if (lowerTask.includes('life insurance')) {
      if (dollarAmount) {
        return {
          text: `Get ${dollarAmount} Quote`,
          url: 'https://www.policygenius.com/life-insurance/',
          icon: '🛡️'
        };
      }
      return {
        text: 'Life Insurance Quotes',
        url: 'https://www.policygenius.com/life-insurance/',
        icon: '🛡️'
      };
    }

    if (lowerTask.includes('health')) {
      return {
        text: 'Health Insurance',
        url: 'https://www.healthcare.gov/',
        icon: '🏥'
      };
    }

    if (lowerTask.includes('disability')) {
      return {
        text: 'Disability Insurance',
        url: 'https://www.policygenius.com/disability-insurance/',
        icon: '🦽'
      };
    }

    return {
      text: 'Compare Insurance',
      url: 'https://www.policygenius.com/',
      icon: '🛡️'
    };
  }

  // CREDIT REPORTS & SCORES
  if (lowerTask.includes('credit report') || lowerTask.includes('pull credit')) {
    return {
      text: 'Free Credit Report',
      url: 'https://www.annualcreditreport.com/',
      icon: '📊'
    };
  }

  if (lowerTask.includes('credit score') || lowerTask.includes('check score')) {
    return {
      text: 'Free Credit Score',
      url: 'https://www.creditkarma.com/',
      icon: '📈'
    };
  }

  // MORTGAGE SHOPPING
  if (lowerTask.includes('mortgage') || lowerTask.includes('lender') || lowerTask.includes('pre-qual') || lowerTask.includes('pre-approv')) {
    if (lowerTask.includes('rate')) {
      return {
        text: 'Compare Mortgage Rates',
        url: 'https://www.nerdwallet.com/mortgages/mortgage-rates',
        icon: '🏦'
      };
    }
    return {
      text: 'Get Pre-Approved',
      url: 'https://www.nerdwallet.com/mortgages/mortgage-rates',
      icon: '🏦'
    };
  }

  // CHILDCARE - Location aware
  if (lowerTask.includes('daycare') || lowerTask.includes('childcare')) {
    if (userProfile?.location) {
      const city = userProfile.location.split(',')[0].trim();
      return {
        text: `Daycares in ${city}`,
        url: 'https://www.care.com/c/daycare-near-me/',
        icon: '👶'
      };
    }
    return {
      text: 'Find Daycare',
      url: 'https://www.care.com/c/daycare-near-me/',
      icon: '👶'
    };
  }

  // NANNY services
  if (lowerTask.includes('nanny')) {
    return {
      text: 'Find Nannies',
      url: 'https://www.care.com/nannies',
      icon: '👨‍👩‍👧'
    };
  }

  // 529 COLLEGE SAVINGS - State aware
  if (lowerTask.includes('529') || lowerTask.includes('college savings')) {
    if (userProfile?.location) {
      const state = userProfile.location.split(',')[1]?.trim();

      if (state?.toLowerCase().includes('wa') || state?.toLowerCase().includes('washington')) {
        return {
          text: 'Washington GET 529',
          url: 'https://www.wastate529.wa.gov/',
          icon: '🎓'
        };
      }

      if (state?.toLowerCase().includes('ca') || state?.toLowerCase().includes('california')) {
        return {
          text: 'California ScholarShare',
          url: 'https://www.scholarshare529.com/',
          icon: '🎓'
        };
      }
    }

    return {
      text: 'Compare 529 Plans',
      url: 'https://www.savingforcollege.com/compare-529-plans',
      icon: '🎓'
    };
  }

  // JOB SEARCH / NETWORKING
  if (lowerTask.includes('linkedin') || lowerTask.includes('update profile') || lowerTask.includes('network')) {
    return {
      text: 'Update LinkedIn',
      url: 'https://www.linkedin.com/',
      icon: '💼'
    };
  }

  if (lowerTask.includes('resume') || lowerTask.includes('cv')) {
    return {
      text: 'Resume Builder',
      url: 'https://www.resume.io/',
      icon: '📄'
    };
  }

  // HOME INSPECTION
  if (lowerTask.includes('inspection') || lowerTask.includes('inspector')) {
    return {
      text: 'Find Inspector',
      url: 'https://www.nachi.org/find-an-inspector',
      icon: '🔍'
    };
  }

  // REAL ESTATE AGENTS
  if (lowerTask.includes('agent') || lowerTask.includes('realtor')) {
    return {
      text: 'Find Real Estate Agent',
      url: 'https://www.realtor.com/realestateagents',
      icon: '🏘️'
    };
  }

  // TAX PREPARATION
  if (lowerTask.includes('tax') && !lowerTask.includes('credit')) {
    if (lowerTask.includes('w-4') || lowerTask.includes('w4')) {
      return {
        text: 'W-4 Calculator',
        url: 'https://www.irs.gov/individuals/tax-withholding-estimator',
        icon: '📋'
      };
    }
    if (lowerTask.includes('fsa') || lowerTask.includes('dependent care')) {
      return {
        text: 'FSA Info',
        url: 'https://www.healthcare.gov/have-job-based-coverage/flexible-spending-accounts/',
        icon: '💳'
      };
    }
    return {
      text: 'Tax Resources',
      url: 'https://www.irs.gov/',
      icon: '📝'
    };
  }

  // ESTATE PLANNING
  if (lowerTask.includes('will') || lowerTask.includes('estate') || lowerTask.includes('beneficiar')) {
    return {
      text: 'Create a Will',
      url: 'https://www.nolo.com/legal-encyclopedia/wills',
      icon: '📜'
    };
  }

  // EMERGENCY FUND
  if (lowerTask.includes('emergency fund')) {
    return {
      text: 'Best Savings Accounts',
      url: 'https://www.nerdwallet.com/best/banking/high-yield-online-savings-accounts',
      icon: '🚨'
    };
  }

  return null;
}

// Helper to get personalized resource links based on profile
export function getPersonalizedResources(userProfile?: {
  location?: string;
  transition?: string;
}): {
  calculators: ({ text: string; url: string; icon: string } | null)[];
  insurance: ({ text: string; url: string; icon: string } | null)[];
  savings: ({ text: string; url: string; icon: string } | null)[];
  credit: ({ text: string; url: string; icon: string } | null)[];
  realEstate?: ({ text: string; url: string; icon: string } | null)[];
  childcare?: ({ text: string; url: string; icon: string } | null)[];
} {
  const resources: {
    calculators: ({ text: string; url: string; icon: string } | null)[];
    insurance: ({ text: string; url: string; icon: string } | null)[];
    savings: ({ text: string; url: string; icon: string } | null)[];
    credit: ({ text: string; url: string; icon: string } | null)[];
    realEstate?: ({ text: string; url: string; icon: string } | null)[];
    childcare?: ({ text: string; url: string; icon: string } | null)[];
  } = {
    calculators: [
      getTaskActionLink('mortgage calculator', userProfile),
      getTaskActionLink('calculate debt to income', userProfile),
      getTaskActionLink('budget calculator', userProfile),
      getTaskActionLink('savings calculator', userProfile),
    ].filter(Boolean),

    insurance: [
      getTaskActionLink('life insurance', userProfile),
      getTaskActionLink('health insurance', userProfile),
      getTaskActionLink('disability insurance', userProfile),
    ].filter(Boolean),

    savings: [
      getTaskActionLink('open high-yield savings account', userProfile),
      getTaskActionLink('automatic transfer setup', userProfile),
      getTaskActionLink('529 college savings', userProfile),
    ].filter(Boolean),

    credit: [
      getTaskActionLink('pull credit report', userProfile),
      getTaskActionLink('check credit score', userProfile),
      getTaskActionLink('mortgage rates', userProfile),
    ].filter(Boolean),
  };

  // Add transition-specific resources
  if (userProfile?.transition?.toLowerCase().includes('home') ||
      userProfile?.transition?.toLowerCase().includes('buy')) {
    resources.realEstate = [
      getTaskActionLink('find real estate agent', userProfile),
      getTaskActionLink('home inspection', userProfile),
    ].filter(Boolean);
  }

  if (userProfile?.transition?.toLowerCase().includes('baby') ||
      userProfile?.transition?.toLowerCase().includes('parent')) {
    resources.childcare = [
      getTaskActionLink('find daycare', userProfile),
      getTaskActionLink('find nanny', userProfile),
    ].filter(Boolean);
  }

  return resources;
}
