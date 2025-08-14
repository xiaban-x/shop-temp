import { Boot, DomEditor, IDomEditor, IModuleConf, SlateDescendant, SlateElement } from "@wangeditor/editor"
import { title } from "process"
import { VNode, h } from "snabbdom"


type EmptyText = {
    text: ''
}

export type AttachmentElement = {
    type: 'attachment'
    title: string
    children: EmptyText[]
}

const myResume: AttachmentElement = {  // TS 语法
    type: 'attachment',
    title: '',
    children: [{ text: '' }]  // void 元素必须有一个 children ，其中只有一个空字符串，重要！！！
}

function withAttachment<T extends IDomEditor>(editor: T) {  // TS 语法
    // function withAttachment(editor) {                        // JS 语法
    const { isInline, isVoid } = editor
    const newEditor = editor

    newEditor.isInline = elem => {
        const type = DomEditor.getNodeType(elem)
        if (type === 'attachment') return true // 针对 type: attachment ，设置为 inline
        return isInline(elem)
    }

    newEditor.isVoid = elem => {
        const type = DomEditor.getNodeType(elem)
        if (type === 'attachment') return true // 针对 type: attachment ，设置为 void
        return isVoid(elem)
    }

    return newEditor // 返回 newEditor ，重要！！！
}

Boot.registerPlugin(withAttachment)

function renderAttachment(elem: SlateElement, children: VNode[] | null, editor: IDomEditor): VNode {
    // 附件元素 vnode
    const attachVnode = h(
        'input',
        {
            props: { type: "text", placeholder: "标题" },
            style: { display: 'inline-block', marginLeft: '18.5px', marginRight: "22.5px", width: "97%", height: "46px", backgroundColor: "#d8d8d8", paddingLeft: "27px" },
            on: { click() { console.log(title) } }
        }
    )

    return attachVnode
}

const renderElemConf = {
    type: 'attachment',
    renderElem: renderAttachment,
}

Boot.registerRenderElem(renderElemConf)

export function attachmentToHtml(elem: SlateElement, childrenHtml: string): string {
    // const html = `<input data-w-e-type="attachment" data-w-e-is-void data-w-e-is-inline"></input>`
    const html = `<input
        data-w-e-type="attachment"
        data-w-e-is-void
        data-w-e-is-inline
        />`

    return html
}

const elemToHtmlConf = {
    type: 'attachment', // 新元素的 type ，重要！！！
    elemToHtml: attachmentToHtml,
}

Boot.registerElemToHtml(elemToHtmlConf)


export default function parseAttachmentHtml(domElem: Element, children: SlateDescendant[], editor: IDomEditor): SlateElement {  // TS 语法

    // 从 DOM element 中获取“附件”的信息
    const title = domElem.getAttribute('data-title') || ''

    // 生成“附件”元素（按照此前约定的数据结构）
    const myResume = {
        type: 'attachment',
        title,
        children: [{ text: '' }],
    }

    return myResume
}