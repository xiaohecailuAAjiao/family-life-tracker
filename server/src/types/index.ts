export enum ExpenseCategory {
  DINING = 'DINING',
  TRANSPORT = 'TRANSPORT',
  SHOPPING = 'SHOPPING',
  MEDICAL = 'MEDICAL',
  EDUCATION = 'EDUCATION',
  ENTERTAINMENT = 'ENTERTAINMENT',
  HOUSING = 'HOUSING',
  OTHER = 'OTHER',
}

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  [ExpenseCategory.DINING]: '餐饮',
  [ExpenseCategory.TRANSPORT]: '交通',
  [ExpenseCategory.SHOPPING]: '购物',
  [ExpenseCategory.MEDICAL]: '医疗',
  [ExpenseCategory.EDUCATION]: '教育',
  [ExpenseCategory.ENTERTAINMENT]: '娱乐',
  [ExpenseCategory.HOUSING]: '居住',
  [ExpenseCategory.OTHER]: '其他',
}

export interface ExpenseStats {
  total: number
  byCategory: { category: ExpenseCategory; label: string; amount: number; count: number }[]
  dailyTrend: { date: string; amount: number }[]
}