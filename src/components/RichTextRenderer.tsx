'use client'

interface RichTextRendererProps {
  nodes: any[]
  className?: string
}

function renderNode(node: any, index: number): React.ReactNode {
  if (!node || typeof node !== 'object') {
    return <span key={index}>[Invalid Node]</span>
  }

  // Text node
  if (node.__type === 'text' || (node.__key && typeof node.getTextContent === 'function')) {
    const text = node.getTextContent?.() || ''
    const format = node.__format || 0
    const style = node.__style
    let styleObj: Record<string, any> = {}
    if (format & 1) styleObj.fontWeight = '600'
    if (format & 2) styleObj.fontStyle = 'italic'
    if (format & 4) styleObj.textDecoration = 'line-through'
    if (format & 8) styleObj.textDecoration = 'underline'
    if (style) {
      if (style.color) styleObj.color = style.color
      if (style.backgroundColor) styleObj.backgroundColor = style.backgroundColor
    }
    return <span key={index} style={styleObj}>{text}</span>
  }

  // Element node
  if (!node.getType || !node.getChildren) {
    return <span key={index}>[Unknown Node]</span>
  }

  const children = node.getChildren().map((child: any, i: number) => renderNode(child, i))

  switch (node.getType()) {
    case 'heading': {
      const tag = `h${node.getTag?.() || 2}` as keyof React.JSX.IntrinsicElements
      const Tag = tag
      return <Tag key={index} className="richtext-heading">{children}</Tag>
    }
    case 'paragraph':
      return <p key={index} className="richtext-paragraph">{children}</p>
    case 'link': {
      const linkNode = node as any
      return (
        <a
          key={index}
          href={linkNode.getURL?.()}
          target={linkNode.getTarget?.()}
          rel={linkNode.getRel?.() || 'noopener noreferrer'}
          title={linkNode.getTitle?.()}
          className="richtext-link"
        >
          {children}
        </a>
      )
    }
    case 'list': {
      const listNode = node as any
      const Tag = listNode.getListType?.() === 'number' ? 'ol' : 'ul'
      return <Tag key={index} className="richtext-list">{children}</Tag>
    }
    case 'listitem':
      return <li key={index}>{children}</li>
    case 'quote':
      return <blockquote key={index} className="richtext-quote">{children}</blockquote>
    case 'code':
      return <code key={index} className="richtext-inline-code">{children}</code>
    case 'horizontalrule':
      return <hr key={index} className="richtext-hr" />
    case 'image': {
      const imgNode = node as any
      return (
        <figure key={index} className="richtext-figure">
          <img src={imgNode.getSrc?.()} alt={imgNode.getAltText?.() || ''} width={imgNode.getWidth?.()} height={imgNode.getHeight?.()} loading="lazy" />
          {imgNode.getCaption?.() && <figcaption className="richtext-caption">{imgNode.getCaption()}</figcaption>}
        </figure>
      )
    }
    case 'video': {
      const vidNode = node as any
      return (
        <figure key={index} className="richtext-figure">
          <video src={vidNode.getSrc?.()} width={vidNode.getWidth?.()} height={vidNode.getHeight?.()} controls playsInline />
          {vidNode.getCaption?.() && <figcaption className="richtext-caption">{vidNode.getCaption()}</figcaption>}
        </figure>
      )
    }
    default:
      console.warn(`Unknown Lexical node type: ${node.getType()}`)
      return <div key={index} className="richtext-unknown">[Unknown: {node.getType()}]</div>
  }
}

interface RichTextRendererProps {
  nodes: any[]
  className?: string
}

export function RichTextRenderer({ nodes, className }: RichTextRendererProps) {
  if (!nodes || !Array.isArray(nodes) || nodes.length === 0) {
    return null
  }

  return (
    <div className={`richtext-content ${className || ''}`}>
      {nodes.map((node, index) => renderNode(node, index))}
    </div>
  )
}