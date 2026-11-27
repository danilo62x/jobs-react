import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import ApexChart from '@/components/ui/ApexChart'
import type { StageId } from '@/data/types'

interface Props {
  data: { stage: StageId; nameKey: string; count: number }[]
  height?: number
}

/** Horizontal bar "funnel" of candidate counts by pipeline stage. */
export default function FunnelChart({ data, height = 300 }: Props) {
  const { t } = useTranslation()

  const categories = data.map((d) => t(`stages.${d.stage}`))
  const series = [{ name: t('ats.candidatesLabel'), data: data.map((d) => d.count) }]

  const options: ApexOptions = {
    chart: { type: 'bar' },
    plotOptions: {
      bar: { horizontal: true, borderRadius: 4, barHeight: '60%', distributed: true },
    },
    colors: ['#7592ff', '#465fff', '#0ba5ec', '#f79009', '#9b8afb', '#12b76a'],
    dataLabels: { enabled: true },
    legend: { show: false },
    xaxis: { categories },
    grid: { strokeDashArray: 4 },
  }

  return <ApexChart type="bar" series={series} options={options} height={height} />
}
