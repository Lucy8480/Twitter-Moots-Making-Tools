# Twitter Moots Making Tools

**[English](#english) · [한국어](#한국어) · [日本語](#日本語) · [Español](#español)**

## 📎Link : 
https://twitter-moots-making-tools-moots.vercel.app/

## English

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="Profile Studio guide" width="300" /></p>

## 1. Profile Studio User Guide

In Profile Studio, arrange photos, text, and stickers you created yourself<br>
to make a profile image that reflects your style. <br>
Open the deployed website and start using it right away—no installation needed. <br>

### File tree

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                 # Profile Studio user guide
└── moots/
    ├── app.js                # JavaScript for editing features and app behavior
    ├── diagnostics.js        # Records runtime and PNG export diagnostic logs
    ├── genshin-manifest.js   # List of Genshin Impact images
    ├── html-to-image.min.js  # Third-party library that converts the canvas to an image
    ├── index.html            # Web app structure and interface text
    ├── server.js             # Server used to run the app locally
    ├── style.css             # Visual design and responsive layout
    ├── vercel.json           # Vercel deployment configuration
    └── images/
        └── TREE of SAVIOR/   # TREE of SAVIOR images available in the app
        └── Genshin Impact/   # Genshin Impact images available in the app
            ├── *.png         # 92 PNG images
            ├── *.jpg         # 13 JPG images
            └── *.webp        # 1 WebP image
                               # 106 images in total
```

## 2. Get started

1. Open the deployed Profile Studio website.
2. Edit the profile shown when the app opens, or remove items you do not need to create a new design.
3. When you are finished, select **Export PNG** to save your design as an image.

Use the language menu in the upper-right corner to choose Korean, Japanese, English, or Spanish. <br>
Your selected language is remembered in this browser. <br>

## 3. Add and edit elements

In the **Elements** tab on the left, select a heading, text, profile detail,<br>
color panel, checkbox, or emoji to add it to the canvas. <br>

- Select and drag an element to move it.
- Drag a corner handle to resize it.
- Double-click text or select it and edit its content in **Properties** on the right.
- Select an element in **Layers** on the right, use the arrows to change its order, or select **×** to delete it.
- With no element selected, adjust the canvas size and background in the properties area on the right.

## 4. Photos and D.I.Y. stickers

In the **Images** tab on the left, select **Add images** to add photos from your device. <br>
If the center image area in the sample profile is empty, the photo is placed there. <br>
If the center area already contains an image, the new photo may replace it. <br>

To add a transparent PNG as a decorative element, select **Add PNG stickers**. <br>
Each selected sticker is added to the canvas as a layer. <br>
You can move, resize, reorder, and delete it like any other element. <br>

Expand **Genshin Impact** to view the available character images. <br>
Search by file name and select an image to apply it to the center image area. <br>
The remaining ```TREE of SAVIOR``` images are planned for a future update.

To crop a photo into a circle, heart, or other shape, select a shape in the **Frames** tab<br>
and then add a photo. <br>
You can also select a photo already on the canvas and change its frame in **Properties**.

Please upload only images you created or have permission to use. <br>

## 5. Hand drawing and highlighter

1. In the **Images** tab, turn on **Draw with pen**.
2. Select **Pen** or **Highlighter**, then adjust the color and size. <br>
   You can also adjust the highlighter opacity.
3. Drag on the canvas to draw. <br>
   Select the drawing button again to return to selecting and moving elements.

## 6. Canvas view

- Use the `−` and `+` buttons or zoom slider to adjust the on-screen canvas from<br>
  50% to 200%. Select the fit button to return to 100%.
- Select the grid button or press `G` to show or hide the editing grid. <br>
  The grid is not included in the PNG file.
- To move an element precisely, select it and press an arrow key. <br>
  Hold `Shift` while pressing an arrow key to move it farther.

## 7. Save and undo

Your work is saved automatically in the current browser. <br>
This automatic save is not shared with other browsers or devices.

- Select **Save project** to download a JSON project file you can continue editing later.
- To continue on another device or browser, select **Load project**<br>
  and open the JSON file you saved.
- Use `Ctrl+Z` / `Ctrl+Y` to undo and redo. <br>
  On Mac, use `⌘+Z` / `⌘+Y`.
- Select an element and press `Delete` or `Backspace` to remove it.

## 8. Export as PNG

Set the zoom back to 100%, then select **Export PNG**. <br>
The entire canvas is saved as one PNG image, without the editor controls<br>
or selection outlines. <br>
If you cannot find the downloaded image, check your browser's downloads list.<br>

Images loaded from external websites may not be included in the PNG<br>
because of those sites' security settings. <br>
If this happens, save the image to your device, add it again with **Add images**, and export once more.

## 9. If the image list does not appear or saving fails

If the image list is missing, refresh the page. <br>
If PNG export continues to fail, select **Download diagnostics** below the canvas<br>
to save a diagnostic log, then include it when reporting the issue. <br>

## 한국어

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="프로필 스튜디오 사용 안내" width="300" /></p>

## 1. Profile Studio 사용 안내

Profile Studio에서 사진과 글, 직접 만든 스티커를 <br>
배치해 나만의 프로필 이미지를 만들어 보세요. <br>
별도의 설치 없이 배포된 웹사이트를 열어 바로 사용할 수 있습니다. <br>

### 파일트리

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                 # 사용자용 Profile Studio 사용 안내
└── moots/
    ├── app.js                # 편집 기능과 앱 동작을 담당하는 JavaScript
    ├── diagnostics.js        # 실행 및 PNG 내보내기 진단 로그 기록
    ├── genshin-manifest.js   # 원신 이미지 목록
    ├── html-to-image.min.js  # 작업 영역을 이미지로 변환하는 외부 라이브러리
    ├── index.html            # 웹 앱의 화면 구성과 UI 문구
    ├── server.js             # 로컬에서 앱을 실행할 때 사용하는 서버
    ├── style.css             # 화면 디자인과 반응형 레이아웃
    ├── vercel.json           # Vercel 배포 설정
    └── images/
        └── TREE of SAVIOR/   # 앱에서 선택할 TREE of SAVIOR 이미지 보관 폴더
        └── Genshin Impact/   # 앱에서 선택할 원신 이미지 보관 폴더
            ├── *.png         # PNG 이미지 92개
            ├── *.jpg         # JPG 이미지 13개
            └── *.webp        # WebP 이미지 1개
                               # 이미지 총 106개
```

## 2. 시작하기

1. 배포된 Profile Studio 웹사이트를 엽니다.
2. 처음 표시되는 프로필을 그대로 편집하거나, 필요 없는 요소를 지워 새 디자인으로 바꿉니다.
3. 완성되면 **Export PNG**를 눌러 이미지 파일로 저장합니다.

화면 오른쪽 위의 언어 메뉴에서 <br>
한국어, 일본어, 영어, 스페인어를 선택할 수 있습니다. <br>
선택한 언어는 현재 브라우저에 기억됩니다. <br>

## 3. 요소 추가와 편집

왼쪽 **Elements** 탭에서 제목, 텍스트, 프로필 항목, <br>
컬러 패널, 체크박스, 이모지를 눌러 작업 영역에 추가합니다. <br>

- 요소를 선택한 뒤 끌어서 위치를 옮깁니다.
- 모서리 조절점을 끌어 크기를 바꿉니다.
- 텍스트를 두 번 클릭하거나 선택한 뒤 오른쪽 **Properties**에서 내용을 수정합니다.
- 오른쪽 **Layers**에서 요소를 선택하고 화살표로 앞뒤 순서를 바꾸거나 **×**를 눌러 삭제합니다.
- 선택한 요소가 없을 때 오른쪽 속성 영역에서 캔버스 크기와 배경을 조정할 수 있습니다.

## 4. 사진과 D.I.Y 스티커

왼쪽 **Images** 탭에서 **Add images**를 눌러 기기의 사진을 추가합니다. <br>
기본 프로필의 가운데 이미지 영역이 비어 있으면 사진이 그 자리에 들어갑니다. <br>
가운데 영역에 이미지가 이미 있으면 새 사진이 해당 이미지를 바꿀 수 있습니다. <br>

투명 PNG를 꾸미기 요소로 더하려면 **Add PNG stickers**를 누릅니다. <br>
선택한 스티커는 작업 영역에 레이어로 추가되며, <br>
다른 요소처럼 이동·크기 조절·순서 변경·삭제할 수 있습니다. <br>

**Genshin Impact**를 펼치면 제공된 캐릭터 이미지 목록을 볼 수 있습니다. <br>
검색창에서 파일 이름을 찾고 이미지를 선택하면 가운데 이미지 영역에 적용됩니다. <br>
나머지 ```TREE of SAVIOR``` 이미지는 추후 추가할 계획입니다.

사진을 원형이나 하트 등으로 자르려면 **Frames** 탭에서 <br>
모양을 고른 뒤 사진을 추가하세요. <br>
이미 배치한 사진은 선택 후 **Properties**에서 프레임 모양을 바꿀 수 있습니다.

본인이 만들었거나 사용할 권한이 있는 이미지만 업로드해 주세요. <br>

## 5. 손그림과 형광펜

1. **Images** 탭에서 **Draw with pen**을 켭니다.
2. **Pen** 또는 **Highlighter**를 선택하고 색상과 두께를 조절합니다. <br>
   형광펜은 투명도도 조절할 수 있습니다.
3. 작업 영역에서 드래그해 그립니다. <br>
   그리기 버튼을 다시 누르면 요소 선택과 이동 모드로 돌아갑니다.

## 6. 작업 영역 보기

- `−`와 `+` 버튼 또는 확대 비율 슬라이더로 화면의 캔버스 크기를 <br>
  50%에서 200%까지 조절합니다. 맞춤 버튼을 누르면 100%로 돌아갑니다.
- 격자 버튼을 누르거나 `G` 키를 눌러 편집용 격자를 켜고 끕니다. <br>
  격자는 PNG 파일에 포함되지 않습니다.
- 요소를 세밀하게 옮기려면 선택한 뒤 방향키를 누릅니다. <br>
  `Shift`를 누른 채 방향키를 누르면 더 크게 이동합니다.

## 7. 저장과 되돌리기

작업 내용은 현재 브라우저에 자동 저장됩니다. <br>
자동 저장 내용은 다른 브라우저나 기기와 공유되지 않습니다.

- **Save project**를 누르면 나중에 이어서 편집할 수 있는 <br>
  프로젝트 JSON 파일을 내려받습니다.
- 다른 기기나 브라우저에서 이어서 작업하려면 **Load project**를 <br>
  눌러 저장해 둔 JSON 파일을 불러옵니다.
- `Ctrl+Z` / `Ctrl+Y`로 실행 취소와 다시 실행을 할 수 있습니다. <br>
  Mac에서는 `⌘+Z` / `⌘+Y`를 사용합니다.
- 요소를 선택한 뒤 `Delete` 또는 `Backspace`를 누르면 삭제됩니다.

## 8. PNG로 내보내기

내보내기 전에 확대·축소를 100%로 맞춘 뒤 **Export PNG**를 누릅니다. <br>
편집 메뉴나 선택 테두리는 제외하고 작업 영역 <br>
전체를 PNG 이미지 한 장으로 저장합니다. <br>
다운로드한 이미지가 보이지 않으면 브라우저의 다운로드 목록을 확인해 주세요.<br>

웹사이트 외부에서 불러온 이미지는 해당 <br>
사이트의 보안 설정에 따라 PNG에 포함되지 않을 수 있습니다. <br>
문제가 생기면 이미지를 기기에 저장한 뒤 **Add images**로 다시 올려 내보내 보세요.

## 9. 이미지 목록이 보이지 않거나 저장에 문제가 있을 때

이미지 목록이 표시되지 않으면 페이지를 새로고침해 보세요. <br>
PNG 저장에 문제가 계속되면 작업 영역 아래의 **Download diagnostics**를 <br>
눌러 진단 로그를 저장한 뒤 문제를 알릴 때 함께 전달해 주세요. <br>

## 日本語

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="Profile Studioの使い方" width="300" /></p>

## 1. Profile Studioの使い方

写真、テキスト、自分で作ったステッカーを配置して、<br>
自分らしいプロフィール画像を作成しましょう。 <br>
公開中のウェブサイトを開けば、インストールなしですぐに使えます。 <br>

### ファイルツリー

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                 # Profile Studioのユーザーガイド
└── moots/
    ├── app.js                # 編集機能とアプリの動作を担当するJavaScript
    ├── diagnostics.js        # 実行時およびPNG書き出しの診断ログを記録
    ├── genshin-manifest.js   # 原神画像の一覧
    ├── html-to-image.min.js  # キャンバスを画像に変換する外部ライブラリ
    ├── index.html            # ウェブアプリの画面構成とUIテキスト
    ├── server.js             # アプリをローカルで実行するためのサーバー
    ├── style.css             # 画面デザインとレスポンシブレイアウト
    ├── vercel.json           # Vercelのデプロイ設定
    └── images/
        └── TREE of SAVIOR/   # アプリで選択できるTREE of SAVIOR画像のフォルダー
        └── Genshin Impact/   # アプリで選択できる原神画像のフォルダー
            ├── *.png         # PNG画像 92個
            ├── *.jpg         # JPG画像 13個
            └── *.webp        # WebP画像 1個
                               # 合計106個
```

## 2. はじめに

1. 公開中のProfile Studioウェブサイトを開きます。
2. 最初に表示されるプロフィールを編集するか、不要な要素を削除して新しいデザインを作ります。
3. 完成したら **Export PNG** を選び、画像として保存します。

画面右上の言語メニューから、韓国語、日本語、英語、スペイン語を選べます。 <br>
選択した言語は現在のブラウザーに保存されます。 <br>

## 3. 要素の追加と編集

左側の **Elements** タブで、見出し、テキスト、プロフィール項目、<br>
カラーパネル、チェックボックス、絵文字を選んでキャンバスに追加します。 <br>

- 要素を選択してドラッグすると移動できます。
- 角のハンドルをドラッグするとサイズを変更できます。
- テキストをダブルクリックするか、選択して右側の **Properties** で内容を編集します。
- 右側の **Layers** で要素を選び、矢印で重ね順を変更するか **×** で削除します。
- 要素を選択していない状態で、右側のプロパティ欄からキャンバスのサイズや背景を調整できます。

## 4. 写真とD.I.Y.ステッカー

左側の **Images** タブで **Add images** を選び、端末の写真を追加します。 <br>
サンプルプロフィールの中央画像エリアが空いていれば、写真がそこに配置されます。 <br>
中央エリアにすでに画像がある場合、新しい写真で置き換わることがあります。 <br>

透過PNGを飾りとして追加するには **Add PNG stickers** を選びます。 <br>
選択したステッカーはキャンバスにレイヤーとして追加され、<br>
ほかの要素と同じように移動、サイズ変更、順序変更、削除ができます。 <br>

**Genshin Impact** を開くと、利用可能なキャラクター画像を確認できます。 <br>
ファイル名で検索し、画像を選ぶと中央の画像エリアに適用されます。 <br>
残りの ```TREE of SAVIOR``` 画像は今後追加する予定です。

写真を円形やハートなどに切り抜くには、**Frames** タブで形を選んでから<br>
写真を追加します。 <br>
配置済みの写真を選択して、**Properties** でフレームの形を変更することもできます。

自分で作成した画像、または使用許可のある画像だけをアップロードしてください。 <br>

## 5. 手描きと蛍光ペン

1. **Images** タブで **Draw with pen** を有効にします。
2. **Pen** または **Highlighter** を選び、色と太さを調整します。 <br>
   蛍光ペンは不透明度も調整できます。
3. キャンバス上をドラッグして描きます。 <br>
   描画ボタンをもう一度選ぶと、要素の選択・移動モードに戻ります。

## 6. キャンバス表示

- `−` / `+` ボタンまたはズームスライダーで、画面上のキャンバスを<br>
  50%から200%まで調整します。フィットボタンで100%に戻ります。
- グリッドボタンまたは `G` キーで編集用グリッドを切り替えます。 <br>
  グリッドはPNGファイルには含まれません。
- 要素を選択して矢印キーを押すと細かく移動できます。 <br>
  `Shift` を押しながら矢印キーを押すと大きく移動します。

## 7. 保存と元に戻す

作業内容は現在のブラウザーに自動保存されます。 <br>
自動保存の内容は、別のブラウザーや端末とは共有されません。

- **Save project** を選ぶと、後から編集を続けられるJSONプロジェクトをダウンロードできます。
- 別の端末やブラウザーで続けるには **Load project** を選び、<br>
  保存したJSONファイルを読み込みます。
- `Ctrl+Z` / `Ctrl+Y` で元に戻す・やり直すことができます。 <br>
  Macでは `⌘+Z` / `⌘+Y` を使います。
- 要素を選択して `Delete` または `Backspace` を押すと削除できます。

## 8. PNGとして書き出す

書き出す前にズームを100%に戻し、**Export PNG** を選びます。 <br>
編集メニューや選択枠を含めず、キャンバス全体を<br>
1枚のPNG画像として保存します。 <br>
ダウンロードした画像が見つからない場合は、ブラウザーのダウンロード一覧を確認してください。<br>

外部ウェブサイトから読み込んだ画像は、そのサイトの<br>
セキュリティ設定によりPNGに含まれないことがあります。 <br>
その場合は画像を端末に保存し、**Add images** から追加し直して書き出してください。

## 9. 画像一覧が表示されない、または保存に失敗する場合

画像一覧が表示されない場合はページを再読み込みしてください。 <br>
PNGの保存に失敗する場合は、キャンバス下の **Download diagnostics** を選び、<br>
診断ログを保存して、問題を報告する際に添付してください。 <br>

## Español

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="Guía de Profile Studio" width="300" /></p>

## 1. Guía de uso de Profile Studio

Coloca fotos, texto y pegatinas hechas por ti para crear<br>
una imagen de perfil a tu gusto. <br>
Abre el sitio web publicado y empieza a usarlo sin instalar nada. <br>

### Estructura de archivos

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                 # Guía de uso de Profile Studio
└── moots/
    ├── app.js                # JavaScript para las funciones de edición y la aplicación
    ├── diagnostics.js        # Guarda registros de diagnóstico y exportación PNG
    ├── genshin-manifest.js   # Lista de imágenes de Genshin Impact
    ├── html-to-image.min.js  # Biblioteca externa que convierte el lienzo en una imagen
    ├── index.html            # Estructura de la aplicación y textos de la interfaz
    ├── server.js             # Servidor para ejecutar la aplicación localmente
    ├── style.css             # Diseño visual y disposición adaptable
    ├── vercel.json           # Configuración de despliegue en Vercel
    └── images/
        └── TREE of SAVIOR/   # Carpeta de imágenes de TREE of SAVIOR disponibles en la aplicación
        └── Genshin Impact/   # Carpeta de imágenes de Genshin Impact disponibles en la aplicación
            ├── *.png         # 92 imágenes PNG
            ├── *.jpg         # 13 imágenes JPG
            └── *.webp        # 1 imagen WebP
                               # 106 imágenes en total
```

## 2. Primeros pasos

1. Abre el sitio web publicado de Profile Studio.
2. Edita el perfil que aparece al abrir la aplicación o elimina los elementos que no necesites para crear un diseño nuevo.
3. Cuando termines, selecciona **Export PNG** para guardar el diseño como imagen.

En el menú de idioma, arriba a la derecha, puedes elegir coreano, japonés, inglés o español. <br>
El idioma elegido se recuerda en este navegador. <br>

## 3. Añadir y editar elementos

En la pestaña **Elements** de la izquierda, selecciona un título, texto, detalle del perfil,<br>
panel de color, casilla o emoji para añadirlo al lienzo. <br>

- Selecciona y arrastra un elemento para moverlo.
- Arrastra un tirador de esquina para cambiar su tamaño.
- Haz doble clic en el texto o selecciónalo y edita su contenido en **Properties**, a la derecha.
- Selecciona un elemento en **Layers**, a la derecha, y usa las flechas para cambiar su orden o pulsa **×** para eliminarlo.
- Si no hay ningún elemento seleccionado, puedes ajustar el tamaño y el fondo del lienzo en el panel de propiedades de la derecha.

## 4. Fotos y pegatinas D.I.Y.

En la pestaña **Images** de la izquierda, selecciona **Add images** para añadir fotos de tu dispositivo. <br>
Si el área de imagen central del perfil de ejemplo está vacía, la foto se coloca allí. <br>
Si ya contiene una imagen, la nueva foto puede reemplazarla. <br>

Para añadir un PNG transparente como decoración, selecciona **Add PNG stickers**. <br>
Cada pegatina seleccionada se añade al lienzo como una capa. <br>
Puedes moverla, cambiar su tamaño, reordenarla o eliminarla como cualquier otro elemento. <br>

Despliega **Genshin Impact** para ver las imágenes de personajes disponibles. <br>
Busca por nombre de archivo y selecciona una imagen para aplicarla al área central. <br>
Las demás imágenes de ```TREE of SAVIOR``` se añadirán más adelante.

Para recortar una foto en forma de círculo, corazón u otra figura, elige una forma en **Frames**<br>
y después añade una foto. <br>
También puedes seleccionar una foto ya colocada y cambiar su marco en **Properties**.

Sube únicamente imágenes que hayas creado o que tengas permiso para usar. <br>

## 5. Dibujo a mano y marcador

1. En la pestaña **Images**, activa **Draw with pen**.
2. Selecciona **Pen** o **Highlighter** y ajusta el color y el grosor. <br>
   También puedes ajustar la opacidad del marcador.
3. Arrastra sobre el lienzo para dibujar. <br>
   Vuelve a seleccionar el botón de dibujo para regresar al modo de selección y movimiento.

## 6. Vista del lienzo

- Usa los botones `−` y `+` o el control de zoom para ajustar la vista del lienzo<br>
  entre el 50% y el 200%. Pulsa el botón de ajuste para volver al 100%.
- Pulsa el botón de cuadrícula o la tecla `G` para mostrar u ocultar la cuadrícula de edición. <br>
  La cuadrícula no se incluye en el PNG.
- Para mover un elemento con precisión, selecciónalo y usa las flechas. <br>
  Mantén pulsada `Shift` mientras usas una flecha para moverlo más.

## 7. Guardar y deshacer

El trabajo se guarda automáticamente en el navegador actual. <br>
Este guardado no se comparte con otros navegadores ni dispositivos.

- Selecciona **Save project** para descargar un proyecto JSON y seguir editándolo más adelante.
- Para continuar en otro dispositivo o navegador, selecciona **Load project**<br>
  y abre el archivo JSON guardado.
- Usa `Ctrl+Z` / `Ctrl+Y` para deshacer y rehacer. <br>
  En Mac, usa `⌘+Z` / `⌘+Y`.
- Selecciona un elemento y pulsa `Delete` o `Backspace` para eliminarlo.

## 8. Exportar como PNG

Antes de exportar, vuelve al zoom del 100% y selecciona **Export PNG**. <br>
Se guarda todo el lienzo en una sola imagen PNG, sin los controles del editor<br>
ni los bordes de selección. <br>
Si no encuentras la imagen descargada, revisa la lista de descargas del navegador.<br>

Es posible que las imágenes cargadas desde sitios externos no se incluyan en el PNG<br>
debido a la configuración de seguridad de esos sitios. <br>
Si ocurre, guarda la imagen en tu dispositivo, vuelve a añadirla con **Add images** y exporta otra vez.

## 9. Si no aparece la lista de imágenes o falla la exportación

Si no aparece la lista de imágenes, vuelve a cargar la página. <br>
Si PNG sigue sin exportarse, selecciona **Download diagnostics** debajo del lienzo<br>
para guardar un registro de diagnóstico y adjúntalo al comunicar el problema. <br>
