import {PortableText, type PortableTextBlock} from '@portabletext/react'

export default function RichText({value, className = ''}: {value?: PortableTextBlock[]; className?: string}) {
  if (!value?.length) return null
  return (
    <div className={`prose-site ${className}`}>
      <PortableText
        value={value}
        components={{
          block: {h3: ({children}) => <h3 className="mt-6 mb-2 text-xl font-bold">{children}</h3>},
          list: {bullet: ({children}) => <ul className="ml-5 list-disc space-y-1">{children}</ul>},
        }}
      />
    </div>
  )
}
