export interface GovDataRow {
  id: string;
  state: string;
  district: string;
  year: number;
  category: string;
  metricValue: number;
  status: 'Active' | 'Completed' | 'Pending';
}

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const categories = ['Healthcare', 'Education', 'Agriculture', 'Infrastructure', 'Sanitation'];
const statuses: Array<'Active' | 'Completed' | 'Pending'> = ['Active', 'Completed', 'Pending'];

export function generateGovData(count = 100000): GovDataRow[] {
  const data: GovDataRow[] = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: `IND-${1000000 + i}`,
      state: states[Math.floor(Math.random() * states.length)],
      district: `District ${Math.floor(Math.random() * 50) + 1}`,
      year: 2010 + Math.floor(Math.random() * 15),
      category: categories[Math.floor(Math.random() * categories.length)],
      metricValue: Math.floor(Math.random() * 10000000) / 100, // Budget or population metric
      status: statuses[Math.floor(Math.random() * statuses.length)],
    });
  }
  return data;
}
