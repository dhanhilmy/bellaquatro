import type {Settings} from './types'

export type WaOption = 'product' | 'install'

const OPTION_LABEL: Record<WaOption, string> = {
  product: 'Product only',
  install: 'Product + installation',
}

export function waLink(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

export function buildOrderLink(
  settings: Pick<Settings, 'whatsappNumber' | 'whatsappTemplate'>,
  args: {product: string; type?: string; option: WaOption; url: string},
) {
  const text = (settings.whatsappTemplate || '{product} {type} — {option}\n{url}')
    .replaceAll('{product}', args.product)
    .replaceAll('{type}', args.type ? `Type ${args.type}` : '-')
    .replaceAll('{option}', OPTION_LABEL[args.option])
    .replaceAll('{url}', args.url)
  return waLink(settings.whatsappNumber, text)
}
