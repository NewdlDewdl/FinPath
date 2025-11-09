// Comprehensive financial tips database for infinite tip generation
export const FINANCIAL_TIPS_DATABASE = [
  "An emergency fund isn't about being paranoid—it's about sleeping well at night. Aim for 3-6 months of essential expenses in a high-yield savings account.",
  "Pay yourself first by setting up automatic transfers on payday. You can't spend what you don't see.",
  "High-yield savings accounts are earning 4-5% APY right now—that's 10x more than traditional savings. Don't leave free money on the table.",
  "The 50/30/20 rule: 50% needs, 30% wants, 20% savings. It's not perfect for everyone, but it's a great starting point.",
  "Compound interest is the eighth wonder of the world. Start investing early, even if it's just $50/month.",
  "Your credit score affects more than just loan rates—landlords, employers, and insurance companies all check it.",
  "Diversification isn't just stocks and bonds—consider your human capital, real estate, and business equity too.",
  "Tax-advantaged accounts (401k, IRA, HSA) are the closest thing to free money in finance. Max them out before taxable accounts.",
  "Lifestyle inflation will steal your wealth quietly. Fight the urge to upgrade everything when your income increases.",
  "Insurance is for catastrophes, not conveniences. High deductibles with low premiums often make more financial sense.",
  "Track your net worth quarterly, not your budget daily. The big picture matters more than daily coffee purchases.",
  "Dollar-cost averaging beats trying to time the market. Invest consistently regardless of market conditions.",
  "Your first $100K is the hardest—after that, compound growth does heavy lifting. Don't get discouraged early.",
  "Negotiate your salary once, and you'll benefit for your entire career. Future raises are based on current salary.",
  "Side income beats side hustles. Build scalable revenue streams, not just extra hours worked.",
  "Refinancing isn't just for mortgages—student loans, auto loans, and credit cards all qualify when rates drop.",
  "Financial independence is about options, not early retirement. Money buys choices.",
  "Kids are expensive but front-loaded—daycare years are brutal, but costs drop significantly when they start school.",
  "529 plans have state tax benefits that add up to thousands over time. Check your state's specific advantages.",
  "Disability insurance is more important than life insurance when you're young. You're more likely to become disabled than die.",
  "Roth conversions during low-income years can save massive tax dollars in retirement.",
  "Health Savings Accounts (HSAs) are triple tax-advantaged—deductible going in, grows tax-free, tax-free withdrawals for medical expenses.",
  "Your home is shelter first, investment second. Don't count on real estate appreciation alone for retirement.",
  "Index funds beat 90% of actively managed funds over 20 years. Low fees compound into huge savings.",
  "Target-date funds are 'set and forget' investing. Perfect if you don't want to manage asset allocation yourself.",
  "Backdoor Roth IRAs let high earners access Roth benefits despite income limits. Legal tax optimization everyone should know.",
  "Credit card rewards are only valuable if you pay in full monthly. Interest charges erase all benefits instantly.",
  "Whole life insurance is investment + insurance = expensive at both. Buy term and invest the difference.",
  "Student loan forgiveness programs exist for public service, teachers, and income-driven repayment. Research your eligibility.",
  "Umbrella insurance policies protect against catastrophic liability for pennies on the dollar. Worth it at $500K+ net worth.",
  "The average millionaire has 7 income streams. Diversify your income, not just your investments.",
  "Pre-tax vs Roth contributions: It depends on whether your tax rate is higher now or in retirement. Most people benefit from a mix.",
  "Buying a car new loses 20% value driving off the lot. Used cars 2-3 years old offer the best value.",
  "Life insurance needs drop over time. As you build wealth, you become self-insured and need less coverage.",
  "The best time to job hop is when you don't need to. You negotiate better from a position of strength.",
  "Financial advisors charging 1% AUM will cost you hundreds of thousands over a lifetime. Fee-only advisors cost less.",
  "Employer 401k match is a guaranteed 50-100% return. Always contribute enough to get the full match.",
  "Municipal bonds can be tax-free income for high earners in high-tax states. Compare tax-equivalent yields.",
  "Estate planning isn't just for the wealthy. Everyone needs a will, healthcare proxy, and power of attorney.",
  "Real estate can build wealth, but being a landlord is a second job. Factor in your time and stress tolerance.",
];

/**
 * Get a random financial tip from the database
 */
export function getRandomTip(): string {
  const randomIndex = Math.floor(Math.random() * FINANCIAL_TIPS_DATABASE.length);
  return FINANCIAL_TIPS_DATABASE[randomIndex];
}

/**
 * Get a personalized tip based on user profile
 * Currently returns random tip, but can be enhanced with filtering logic
 */
export function getPersonalizedTip(userProfile?: any): string {
  // Future enhancement: filter tips by transition type, income level, etc.
  // For now, just return a random tip
  return getRandomTip();
}
