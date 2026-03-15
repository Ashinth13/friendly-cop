const colorMap: Record<string, string> = {
  pending:        'bg-yellow-100 text-yellow-700 border-yellow-200',
  investigating:  'bg-blue-100 text-blue-700 border-blue-200',
  resolved:       'bg-green-100 text-green-700 border-green-200',
  closed:         'bg-gray-100 text-gray-600 border-gray-200',
  active:         'bg-red-100 text-red-700 border-red-200',
  responded:      'bg-blue-100 text-blue-700 border-blue-200',
  new:            'bg-purple-100 text-purple-700 border-purple-200',
  reviewed:       'bg-indigo-100 text-indigo-700 border-indigo-200',
  acted_upon:     'bg-green-100 text-green-700 border-green-200',
}

export default function StatusBadge({ status }: { status: string }) {
  const colors = colorMap[status] || 'bg-gray-100 text-gray-600 border-gray-200'
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${colors}`}>
      {status.replace(/_/g, ' ')}
    </span>
  )
}
