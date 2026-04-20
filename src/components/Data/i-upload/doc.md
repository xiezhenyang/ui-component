# IUpload 上传组件

文件上传组件，支持按钮上传和拖拽上传两种模式。

## 基本用法

```tsx
import IUpload from '@/components/Data/i-upload';

function App() {
  const [fileList, setFileList] = useState([]);

  const uploadFile = async formData => {
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });
    return response.json();
  };

  return (
    <IUpload
      requestApi={uploadFile}
      fileList={fileList}
      onChange={setFileList}
    />
  );
}
```

## API

### IUploadProps

| 参数             | 说明                                      | 类型                                   | 默认值              | 必填 |
| ---------------- | ----------------------------------------- | -------------------------------------- | ------------------- | ---- |
| requestApi       | 上传接口，接收 FormData，返回接口原始响应 | `(formData: FormData) => Promise<any>` | -                   | 否   |
| mode             | 上传模式                                  | `'button' \| 'drag'`                   | `'button'`          | 否   |
| accept           | 限制文件类型，如 ".jpg,.png"              | `string`                               | -                   | 否   |
| disabled         | 是否禁用上传                              | `boolean`                              | `false`             | 否   |
| hiddenUploadArea | 是否隐藏上传区域（仅显示文件列表）        | `boolean`                              | `false`             | 否   |
| showUploadList   | 是否显示上传列表                          | `boolean`                              | `true`              | 否   |
| fileList         | 受控模式下的文件列表                      | `FileItem[]`                           | -                   | 否   |
| maxCount         | 最大上传数量                              | `number`                               | `10`                | 否   |
| maxFileSize      | 单个文件最大大小（MB）                    | `number`                               | `5`                 | 否   |
| multiple         | 是否支持多选                              | `boolean`                              | `false`             | 否   |
| onChange         | 文件列表变化回调                          | `(fileList: FileItem[]) => void`       | -                   | 否   |
| onRemove         | 删除文件回调                              | `(file: FileItem) => void`             | -                   | 否   |
| onPreview        | 预览文件回调                              | `(file: FileItem) => void`             | -                   | 否   |
| buttonText       | 按钮文本                                  | `string`                               | `'Click to Upload'` | 否   |
| dragText         | 拖拽区域提示文本                          | `string`                               | -                   | 否   |
| className        | 自定义样式类名                            | `string`                               | -                   | 否   |
| style            | 自定义样式                                | `React.CSSProperties`                  | -                   | 否   |
| fileFieldName    | FormData 中文件字段名                     | `string`                               | `'file'`            | 否   |
| customMessage    | 自定义校验/上传失败提示，传入则不再自动 `ISnackbar` | `(message: IUploadMessagePayload) => void` | -                   | 否   |

### IUploadMessagePayload

组件内置提示对应的结构化类型（可判别联合），仅在传入 `customMessage` 时由回调接收；未传时组件仍使用默认英文 `ISnackbar`。

| `type` | 说明 |
| ------ | ---- |
| `uploadFailed` | 上传请求失败；含 `fileName`、`tempId?`（临时项 id） |
| `invalidAccept` | 拖拽文件不符合 `accept`；含 `accept` |
| `maxCountReached` | 已达数量上限无法再传；含 `maxCount` |
| `maxCountPartial` | 选中文件数超过剩余槽位，已截断；含 `maxCount`、`remainingSlots` |
| `fileSizeExceeded` | 单文件超过大小限制；含 `fileName`、`maxFileSize`（MB） |

### FileItem

```ts
interface FileItem {
  fileName: string; // 文件名（必填）
  url?: string; // 文件URL地址
  loading?: boolean; // 上传中状态
  id?: string | number; // 文件唯一标识
  name?: string; // 文件名（可选，与fileName重复）
  path?: string; // 文件路径
  rawFile?: File; // 原始文件对象（上传时使用）
}
```

## 示例

### 基础按钮上传

```tsx
<IUpload
  requestApi={uploadFile}
  maxCount={1}
  maxFileSize={10}
  onChange={files => console.log(files)}
  onPreview={file => console.log('Preview:', file)}
  onRemove={file => console.log('Remove:', file)}
/>
```

### 多文件上传

```tsx
<IUpload
  requestApi={uploadFile}
  multiple
  maxCount={5}
  accept=".jpg,.png,.pdf"
  buttonText="上传多个文件"
  onChange={files => console.log(files)}
/>
```

### 拖拽上传

```tsx
<IUpload
  requestApi={uploadFile}
  mode="drag"
  multiple
  maxCount={3}
  maxFileSize={20}
  accept="image/*"
  dragText="最多上传 3 个图片文件，每个文件最大 20MB"
  onChange={files => console.log(files)}
/>
```

### 禁用状态

```tsx
<IUpload
  requestApi={uploadFile}
  disabled
  fileList={[
    {
      fileName: 'readonly-file.pdf',
      url: 'https://example.com/readonly.pdf',
      id: '1',
    },
  ]}
/>
```

### 隐藏上传区域

```tsx
<IUpload
  requestApi={uploadFile}
  hiddenUploadArea
  fileList={existingFiles}
  onChange={files => console.log(files)}
/>
```

### 自定义字段名

```tsx
<IUpload
  requestApi={uploadFile}
  fileFieldName="uploadFile"
  buttonText="自定义字段上传"
/>
```

### 自定义提示（customMessage）

传入 `customMessage` 后，组件不再自动弹出 `ISnackbar`，由业务根据 `IUploadMessagePayload` 自行处理（多语言、文案等）。

```tsx
import type { IUploadMessagePayload } from '@/components/Data/i-upload';
import ISnackbar from '@/components/Feedback/i-snackbar';

<IUpload
  requestApi={uploadFile}
  customMessage={(msg: IUploadMessagePayload) => {
    switch (msg.type) {
      case 'uploadFailed':
        ISnackbar.error(`上传失败：${msg.fileName}`);
        break;
      case 'invalidAccept':
        ISnackbar.warning(`仅允许：${msg.accept}`);
        break;
      case 'maxCountReached':
        ISnackbar.warning(`最多 ${msg.maxCount} 个文件`);
        break;
      case 'maxCountPartial':
        ISnackbar.warning(
          `最多 ${msg.maxCount} 个，本次还可传 ${msg.remainingSlots} 个`,
        );
        break;
      case 'fileSizeExceeded':
        ISnackbar.error(
          `${msg.fileName} 超过 ${msg.maxFileSize}MB 限制`,
        );
        break;
    }
  }}
/>
```

### 仅获取文件（不上传）

不传 `requestApi` 时，组件仅作为文件选择器，不会触发上传接口。

```tsx
<IUpload
  onChange={files => {
    // 仅获取文件对象，可用于提交表单等场景
    console.log('Selected files:', files);
  }}
/>
```

### 自定义文件列表

设置 `showUploadList={false}` 隐藏默认列表，使用自定义渲染。

```tsx
const [fileList, setFileList] = useState([]);

<>
  <IUpload
    requestApi={uploadFile}
    showUploadList={false}
    onChange={setFileList}
  />
  <ul>
    {fileList.map(file => (
      <li key={file.id}>{file.fileName}</li>
    ))}
  </ul>
</>;
```

## 受控与非受控模式

### 非受控模式（组件内部管理状态）

```tsx
<IUpload
  requestApi={uploadFile}
  onChange={files => {
    // 文件列表变化时获取最新列表
    console.log('当前文件列表:', files);
  }}
/>
```

### 受控模式（外部管理状态）

```tsx
const [fileList, setFileList] = useState([]);

<IUpload
  requestApi={uploadFile}
  fileList={fileList} // 外部传入
  onChange={setFileList} // 外部控制
/>;
```

## 上传逻辑

1. 用户选择文件（点击按钮或拖拽）
2. 组件校验文件数量、大小和类型
3. 立即添加到列表并显示 loading 状态
4. 并发上传所有文件（使用 Promise.all）
5. 上传成功后更新文件信息，失败则从列表移除

## 注意事项

- `requestApi` 必须返回接口原始响应，包含 `url`、`id`、`name`、`path` 等字段
- 文件大小单位统一为 **MB**
- 拖拽上传时，如果 `multiple=false`，只取第一个文件
- 拖拽上传也会校验 `accept` 文件类型限制
- 禁用状态下删除按钮自动隐藏
- 未传 `customMessage` 时，默认错误提示通过 `ISnackbar` 使用英文；传入 `customMessage` 后由业务自行提示
- 上传过程中外部 `fileList` 变化不会覆盖正在上传的文件
