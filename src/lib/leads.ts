/**
 * Service to handle lead capture for brochure downloads.
 */

export interface LeadProfile {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  countryCode: string;
  goal: string;
  experience: string;
  focus: string;
  timestamp: string;
}

export const saveLead = async (lead: LeadProfile) => {
  console.log('Saving lead profile to BD:', lead);
  
  // In a real implementation with Firebase:
  // const leadsRef = collection(db, 'leads');
  // await addDoc(leadsRef, { ...lead, createdAt: serverTimestamp() });
  
  // For now, we simulate the success
  return new Promise((resolve) => setTimeout(resolve, 1000));
};
