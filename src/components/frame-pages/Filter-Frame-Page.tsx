'use client'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { CommonPagesStyles } from '@/styles/commonpages-styles'
import React from 'react'

type FilterFrameProps = {
  filterClassname?: string
  filterSidebar: React.ReactNode
  content: React.ReactNode
}

const FilterFramePages = ({ content, filterClassname, filterSidebar }: FilterFrameProps) => {
  const ismobile = useIsMobile()
  return (
    <div className={cn(CommonPagesStyles, " md:flex-col  flex gap-6 w-full bg-transparent py-4 ")}>

      <div className={cn("min-w-0", filterClassname)}>
        <div className='hidden xl:block w-[280px] shrink-0'>
          {filterSidebar}
        </div>
        {content}
      </div>
    </div>
  )
}

export default FilterFramePages