import { ReactNode } from 'react'

export interface PolicySection {
  title: string
  content: ReactNode[]
}

export interface PolicyPageProps {
  title: string
  effectiveDate?: string
  sections: PolicySection[]
}