# Twitter Moots Making Tools

**[English](#english) · [한국어](#한국어) · [日本語](#日本語) · [Español](#español)**

## 📎Link : 
https://twitter-moots-making-tools-moots.vercel.app/

## English

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="Profile Studio user guide" width="600" /></p>

## 1. Using Profile Studio

Arrange photos, text, and stickers you have made in Profile Studio<br>
to create your own profile image.<br>
Open the published website and start creating without installing anything.<br>

### File tree

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                       # Profile Studio user guide
└── moots/
    ├── app.js                      # Editing features and app behavior
    ├── diagnostics.js              # Runtime and PNG export diagnostic logs
    ├── genshin-manifest.js         # Genshin Impact image list
    ├── tree-of-savior-manifest.js  # TREE of SAVIOR image list
    ├── html-to-image.min.js        # External library that renders the workspace as an image
    ├── index.html                  # Web app layout and UI text
    ├── server.js                   # Local development server
    ├── style.css                   # Visual design and responsive layout
    ├── vercel.json                 # Vercel deployment settings
    └── images/
        ├── TREE of SAVIOR/         # TREE of SAVIOR images grouped by class
        └── Genshin Impact/         # Genshin Impact images grouped by region
```

## 2. Getting started

1. Open the published Profile Studio website.
2. Edit the profile shown when the site opens, or delete elements you do not need and create a new design.
3. When you are done, select **Export PNG** to save your work as an image.

Use the language menu in the upper-right corner<br>
to choose Korean, Japanese, English, or Spanish.<br>
Your selection is saved in the current browser.<br>

## 3. Adding and editing elements

In the **Elements** tab on the left, select a heading, text, profile item,<br>
color panel, checkbox, or emoji to add it to the workspace.<br>

- Select an element and drag it to move it.
- Drag a corner handle to resize it.
- Double-click text, or select it and edit its content in **Properties** on the right.
- In **Layers** on the right, select an element and use the arrows to change its stacking order, or select **×** to delete it.
- When no element is selected, use the properties area on the right to adjust the canvas size and background.

## 4. Photos and D.I.Y. stickers

In the **Images** tab on the left, select **Add images** to add photos from your device.<br>
If the default profile's center image area is empty, the photo is placed there.<br>
If an image is already in the center area, the new photo may replace it.<br>

To add a transparent PNG as a decorative element, select **Add PNG stickers**.<br>
The sticker is added to the workspace as a layer.<br>
Move, resize, reorder, or delete it just like other elements.<br>

In the **Games** tab, choose a profile template at the top to apply it to the workspace.<br>
Open **Genshin Impact** to browse its images by region in this order:<br>
Travelers → Mondstadt → Liyue → Inazuma → Sumeru → Fontaine → Natlan → Nod-Krai → Snezhnaya.<br>
Search by region or file name, then select an image to place it in the center image area.<br>
Open **TREE of SAVIOR** to browse images grouped into class folders.<br>
Search by class or file name, then select an image to place it in the center image area.<br>

To crop a photo into a circle, heart, or another shape, choose a shape in the **Frames** tab<br>
and then add a photo.<br>
To change the shape of a photo already on the canvas, select it and choose a frame in **Properties**.<br>

Upload only images you created or have permission to use.<br>

## 5. Drawing and highlighting

1. In the **Images** tab, turn on **Draw with pen**.
2. Select **Pen** or **Highlighter**, then adjust the color and thickness.<br>
   You can also adjust the highlighter's opacity.
3. Drag on the workspace to draw.<br>
   Select the drawing button again to return to selecting and moving elements.

## 6. Viewing the workspace

- Use the `−` and `+` buttons or the zoom slider to set the canvas view from 50% to 200%. Select the fit button to return to 100%.
- Select the grid button or press `G` to show or hide the editing grid.<br>
  The grid is not included in PNG exports.
- To move an element precisely, select it and press an arrow key.<br>
  Hold `Shift` while pressing an arrow key to move it farther.

## 7. Saving and undoing

Your work is automatically saved in the current browser.<br>
Autosaved data is not shared with other browsers or devices.<br>

- Select **Save project** to download a project JSON file that you can edit later.
- To continue on another device or browser, select **Load project** and open your saved JSON file.
- Use `Ctrl+Z` / `Ctrl+Y` to undo and redo.<br>
  On Mac, use `⌘+Z` / `⌘+Y`.
- Select an element and press `Delete` or `Backspace` to remove it.

## 8. Exporting a PNG

First add the images you want, then arrange the text and other layers.<br>
Merge the layers, add any marks with the pen or highlighter, and merge the layers again.<br>
Before exporting, set the zoom to 100% and select **Export PNG**.<br>
The entire workspace is saved as a single PNG without the editing controls or selection outlines.<br>
If you cannot find the downloaded image, check your browser's downloads list.<br>

Images loaded from external websites may be excluded from the PNG<br>
because of those sites' security settings.<br>
If this happens, save the image to your device and add it again with **Add images** before exporting.

## 9. If image lists do not appear or saving has a problem

If an image list is missing, try refreshing the page.<br>
If PNG export keeps failing, select **Download diagnostics** below the workspace<br>
to save a diagnostic log, then include it when reporting the problem.<br>

## 한국어

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="프로필 스튜디오 사용 안내" width="300" /></p>

## 1. Profile Studio 사용 안내

Profile Studio에서 사진과 글, 직접 만든 스티커를<br>
배치해 나만의 프로필 이미지를 만들어 보세요.<br>
별도의 설치 없이 배포된 웹사이트를 열어 바로 사용할 수 있습니다.<br>

### 파일 트리 

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                       # 사용자용 Profile Studio 사용 안내
└── moots/
    ├── app.js                      # 편집 기능과 앱 동작을 담당하는 JavaScript
    ├── diagnostics.js              # 실행 및 PNG 내보내기 진단 로그 기록
    ├── genshin-manifest.js         # 원신 이미지 목록
    ├── tree-of-savior-manifest.js  # 트리 오브 세이비어 이미지 목록
    ├── html-to-image.min.js        # 작업 영역을 이미지로 변환하는 외부 라이브러리
    ├── index.html                  # 웹 앱의 화면 구성과 UI 문구
    ├── server.js                   # 로컬 실행용 서버
    ├── style.css                   # 화면 디자인과 반응형 레이아웃
    ├── vercel.json                 # Vercel 배포 설정
    └── images/
        ├── TREE of SAVIOR/         # 클래스별로 분류된 트리 오브 세이비어 이미지
        └── Genshin Impact/         # 지역별로 분류된 원신 이미지
```

## 2. 시작하기

1. 배포된 Profile Studio 웹사이트를 엽니다.
2. 처음 표시되는 프로필을 편집하거나, 필요 없는 요소를 지우고 새 디자인을 만듭니다.
3. 완성되면 **Export PNG**를 눌러 이미지 파일로 저장합니다.

화면 오른쪽 위의 언어 메뉴에서<br>
한국어, 일본어, 영어, 스페인어를 선택할 수 있습니다.<br>
선택한 언어는 현재 브라우저에 저장됩니다.<br>

## 3. 요소 추가와 편집

왼쪽 **Elements** 탭에서 제목, 텍스트, 프로필 항목,<br>
컬러 패널, 체크박스, 이모지를 선택해 작업 영역에 추가합니다.<br>

- 요소를 선택한 뒤 끌어서 위치를 옮깁니다.
- 모서리 조절점을 끌어 크기를 바꿉니다.
- 텍스트를 두 번 클릭하거나 선택한 뒤 오른쪽 **Properties**에서 내용을 수정합니다.
- 오른쪽 **Layers**에서 요소를 선택하고 화살표로 앞뒤 순서를 바꾸거나 **×**를 눌러 삭제합니다.
- 선택한 요소가 없을 때 오른쪽 속성 영역에서 캔버스 크기와 배경을 조정할 수 있습니다.

## 4. 사진과 직접 만든 스티커

왼쪽 **Images** 탭에서 **Add images**를 눌러 기기의 사진을 추가합니다.<br>
기본 프로필의 가운데 이미지 영역이 비어 있으면 사진이 그 자리에 들어갑니다.<br>
가운데 영역에 이미지가 이미 있으면 새 사진이 기존 이미지를 바꿀 수 있습니다.<br>

투명 PNG를 꾸미기 요소로 추가하려면 **Add PNG stickers**를 누릅니다.<br>
선택한 스티커는 작업 영역에 레이어로 추가됩니다.<br>
다른 요소처럼 이동·크기 조절·순서 변경·삭제할 수 있습니다.<br>

**Games** 탭 맨 위에서 프로필 양식을 선택해 작업 영역에 적용할 수 있습니다.<br>
**Genshin Impact**를 펼치면 다음 순서로 지역별 이미지를 볼 수 있습니다.<br>
Travelers → Mondstadt → Liyue → Inazuma → Sumeru → Fontaine → Natlan → Nod-Krai → Snezhnaya.<br>
지역이나 파일 이름을 검색한 뒤 이미지를 선택하면 가운데 이미지 영역에 적용됩니다.<br>
**TREE of SAVIOR**를 펼치면 클래스 폴더별 이미지 목록을 볼 수 있습니다.<br>
클래스나 파일 이름을 검색한 뒤 이미지를 선택하면 가운데 이미지 영역에 적용됩니다.<br>

사진을 원형이나 하트 등으로 자르려면 **Frames** 탭에서 모양을 고른 뒤<br>
사진을 추가하세요.<br>
이미 배치한 사진은 선택 후 **Properties**에서 프레임 모양을 바꿀 수 있습니다.<br>

직접 만들었거나 사용할 권한이 있는 이미지만 업로드해 주세요.<br>

## 5. 손그림과 형광펜

1. **Images** 탭에서 **Draw with pen**을 켭니다.
2. **Pen** 또는 **Highlighter**를 선택하고 색상과 두께를 조절합니다.<br>
   형광펜은 투명도도 조절할 수 있습니다.
3. 작업 영역에서 드래그해 그립니다.<br>
   그리기 버튼을 다시 누르면 요소 선택과 이동 모드로 돌아갑니다.

## 6. 작업 영역 보기

- `−`와 `+` 버튼 또는 확대 비율 슬라이더로 캔버스 화면을 50%에서 200%까지 조절합니다. 맞춤 버튼을 누르면 100%로 돌아갑니다.
- 격자 버튼을 누르거나 `G` 키를 눌러 편집용 격자를 켜고 끕니다.<br>
  격자는 PNG 파일에 포함되지 않습니다.
- 요소를 세밀하게 옮기려면 선택한 뒤 방향키를 누릅니다.<br>
  `Shift`를 누른 채 방향키를 누르면 더 크게 이동합니다.

## 7. 저장과 되돌리기

작업 내용은 현재 브라우저에 자동 저장됩니다.<br>
자동 저장 내용은 다른 브라우저나 기기와 공유되지 않습니다.<br>

- **Save project**를 누르면 나중에 이어서 편집할 수 있는 프로젝트 JSON 파일을 내려받습니다.
- 다른 기기나 브라우저에서 작업을 이어가려면 **Load project**를 눌러 저장한 JSON 파일을 불러옵니다.
- `Ctrl+Z` / `Ctrl+Y`로 실행 취소와 다시 실행을 할 수 있습니다.<br>
  Mac에서는 `⌘+Z` / `⌘+Y`를 사용합니다.
- 요소를 선택한 뒤 `Delete` 또는 `Backspace`를 누르면 삭제됩니다.

## 8. PNG로 내보내기

먼저 원하는 이미지를 추가한 뒤 텍스트와 다른 레이어를 보기 좋게 정리합니다.<br>
레이어를 병합하고, 펜이나 형광펜으로 표시한 다음 레이어를 다시 병합합니다.<br>
내보내기 전에 확대·축소를 100%로 맞추고 **Export PNG**를 누릅니다.<br>
편집 메뉴나 선택 테두리는 제외하고 작업 영역 전체를 PNG 한 장으로 저장합니다.<br>
다운로드한 이미지가 보이지 않으면 브라우저의 다운로드 목록을 확인해 주세요.<br>

외부 웹사이트에서 불러온 이미지는 해당 사이트의 보안 설정에 따라<br>
PNG에 포함되지 않을 수 있습니다.<br>
문제가 생기면 이미지를 기기에 저장한 뒤 **Add images**로 다시 올려 내보내 보세요.

## 9. 이미지 목록이 보이지 않거나 저장에 문제가 있을 때

이미지 목록이 표시되지 않으면 페이지를 새로고침해 보세요.<br>
PNG 저장 문제가 계속되면 작업 영역 아래의 **Download diagnostics**를 눌러<br>
진단 로그를 저장한 뒤 문제를 알릴 때 함께 전달해 주세요.<br>

## 日本語

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="Profile Studioの使い方" width="300" /></p>

## 1. Profile Studioの使い方

Profile Studioで写真やテキスト、自作のステッカーを<br>
配置して、自分だけのプロフィール画像を作成しましょう。<br>
インストールは不要です。公開中のウェブサイトを開けばすぐに使えます。<br>

### ファイルツリー

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                       # Profile Studioのユーザーガイド
└── moots/
    ├── app.js                      # 編集機能とアプリの動作
    ├── diagnostics.js              # 実行時とPNG書き出しの診断ログ
    ├── genshin-manifest.js         # 原神の画像一覧
    ├── tree-of-savior-manifest.js  # TREE of SAVIORの画像一覧
    ├── html-to-image.min.js        # 作業領域を画像に変換する外部ライブラリ
    ├── index.html                  # ウェブアプリの画面構成とUIテキスト
    ├── server.js                   # ローカル実行用サーバー
    ├── style.css                   # デザインとレスポンシブレイアウト
    ├── vercel.json                 # Vercelのデプロイ設定
    └── images/
        ├── TREE of SAVIOR/         # クラス別に分類された画像
        └── Genshin Impact/         # 地域別に分類された原神の画像
```

## 2. はじめに

1. 公開中のProfile Studioウェブサイトを開きます。
2. 最初に表示されるプロフィールを編集するか、不要な要素を削除して新しいデザインを作ります。
3. 完成したら **Export PNG** を選択して画像ファイルとして保存します。

画面右上の言語メニューから<br>
韓国語、日本語、英語、スペイン語を選択できます。<br>
選択した言語は現在のブラウザーに保存されます。<br>

## 3. 要素の追加と編集

左側の **Elements** タブで、見出し、テキスト、プロフィール項目、<br>
カラーパネル、チェックボックス、絵文字を選ぶと作業領域に追加されます。<br>

- 要素を選択してドラッグすると移動できます。
- 角のハンドルをドラッグするとサイズを変更できます。
- テキストをダブルクリックするか、選択して右側の **Properties** で内容を編集します。
- 右側の **Layers** で要素を選び、矢印で重なり順を変更するか、**×** を押して削除します。
- 要素を選択していないときは、右側のプロパティ欄でキャンバスのサイズと背景を調整できます。

## 4. 写真と自作ステッカー

左側の **Images** タブで **Add images** を選び、端末内の写真を追加します。<br>
初期プロフィールの中央画像エリアが空の場合、写真はその位置に配置されます。<br>
中央にすでに画像がある場合、新しい写真で置き換わることがあります。<br>

透過PNGを装飾要素として追加するには **Add PNG stickers** を選びます。<br>
選んだステッカーは作業領域にレイヤーとして追加されます。<br>
ほかの要素と同じように移動、サイズ変更、順序変更、削除ができます。<br>

**Games** タブの上部でプロフィールのテンプレートを選び、作業領域に適用できます。<br>
**Genshin Impact** を開くと、次の順番で地域別の画像を確認できます。<br>
Travelers → Mondstadt → Liyue → Inazuma → Sumeru → Fontaine → Natlan → Nod-Krai → Snezhnaya。<br>
地域名またはファイル名で検索し、画像を選ぶと中央画像エリアに適用されます。<br>
**TREE of SAVIOR** を開くと、クラス別フォルダーに分けられた画像を確認できます。<br>
クラス名またはファイル名で検索し、画像を選ぶと中央画像エリアに適用されます。<br>

写真を円形やハートなどの形に切り抜くには、**Frames** タブで形を選んでから<br>
写真を追加します。<br>
配置済みの写真は、選択して **Properties** からフレームの形を変更できます。<br>

自分で作成した画像、または使用許可のある画像だけをアップロードしてください。<br>

## 5. 手描きと蛍光ペン

1. **Images** タブで **Draw with pen** をオンにします。
2. **Pen** または **Highlighter** を選び、色と太さを調整します。<br>
   蛍光ペンは不透明度も調整できます。
3. 作業領域をドラッグして描きます。<br>
   描画ボタンをもう一度選ぶと、要素の選択・移動モードに戻ります。

## 6. 作業領域の表示

- `−` と `+` ボタン、またはズームスライダーでキャンバス表示を50%から200%まで調整します。フィットボタンで100%に戻せます。
- グリッドボタンまたは `G` キーで編集用グリッドを表示・非表示にします。<br>
  グリッドはPNGに含まれません。
- 要素を細かく移動するには、選択して矢印キーを押します。<br>
  `Shift` を押しながら矢印キーを押すと、より大きく移動します。

## 7. 保存と取り消し

作業内容は現在のブラウザーに自動保存されます。<br>
自動保存データは、ほかのブラウザーや端末とは共有されません。<br>

- **Save project** を選ぶと、後で編集を続けられるプロジェクトJSONファイルをダウンロードします。
- ほかの端末やブラウザーで作業を続けるには、**Load project** を選び、保存したJSONファイルを読み込みます。
- `Ctrl+Z` / `Ctrl+Y` で取り消しとやり直しができます。<br>
  Macでは `⌘+Z` / `⌘+Y` を使います。
- 要素を選択して `Delete` または `Backspace` を押すと削除できます。

## 8. PNGへの書き出し

まず使いたい画像を追加し、テキストやほかのレイヤーを見やすく配置します。<br>
レイヤーを結合し、ペンや蛍光ペンで描画した後、もう一度レイヤーを結合します。<br>
書き出す前にズームを100%にして **Export PNG** を選びます。<br>
編集メニューや選択枠を除き、作業領域全体を1枚のPNGとして保存します。<br>
ダウンロードした画像が見つからない場合は、ブラウザーのダウンロード一覧を確認してください。<br>

外部サイトから読み込んだ画像は、そのサイトのセキュリティ設定によって<br>
PNGに含まれない場合があります。<br>
その場合は画像を端末に保存し、**Add images** から追加し直して書き出してください。

## 9. 画像一覧が表示されない、または保存できない場合

画像一覧が表示されない場合は、ページを再読み込みしてください。<br>
PNGの保存に何度も失敗する場合は、作業領域の下にある **Download diagnostics** を選び、<br>
診断ログを保存して、問題を報告する際に添付してください。<br>

## Español

<p align="center"><img src="https://raw.githubusercontent.com/Lucy8480/KuraiLuna4.github.io/refs/heads/master/images/ETC/2026-12-02%20045833.png" alt="Guía de uso de Profile Studio" width="300" /></p>

## 1. Cómo usar Profile Studio

En Profile Studio, coloca fotos, texto y stickers creados por ti<br>
para diseñar una imagen de perfil propia.<br>
No necesitas instalar nada: abre el sitio web publicado y empieza a usarlo.<br>

### Árbol de archivos

```bash
Twitter-Moots-Making-Tools-master/
├── README.md                       # Guía de usuario de Profile Studio
└── moots/
    ├── app.js                      # Funciones de edición y comportamiento de la aplicación
    ├── diagnostics.js              # Registros de diagnóstico y exportación PNG
    ├── genshin-manifest.js         # Lista de imágenes de Genshin Impact
    ├── tree-of-savior-manifest.js  # Lista de imágenes de TREE of SAVIOR
    ├── html-to-image.min.js        # Biblioteca externa para convertir el área de trabajo en imagen
    ├── index.html                  # Diseño de la aplicación y textos de la interfaz
    ├── server.js                   # Servidor para ejecutar la aplicación localmente
    ├── style.css                   # Diseño visual y adaptación a distintos tamaños
    ├── vercel.json                 # Configuración de despliegue en Vercel
    └── images/
        ├── TREE of SAVIOR/         # Imágenes de TREE of SAVIOR organizadas por clase
        └── Genshin Impact/         # Imágenes de Genshin Impact organizadas por región
```

## 2. Primeros pasos

1. Abre el sitio web publicado de Profile Studio.
2. Edita el perfil inicial o elimina los elementos que no necesites para crear un diseño nuevo.
3. Cuando termines, selecciona **Export PNG** para guardar el resultado como imagen.

En el menú de idioma de la esquina superior derecha,<br>
puedes elegir coreano, japonés, inglés o español.<br>
El idioma elegido se guarda en el navegador actual.<br>

## 3. Añadir y editar elementos

En la pestaña **Elements** de la izquierda, selecciona un título, texto, elemento de perfil,<br>
panel de color, casilla o emoji para añadirlo al área de trabajo.<br>

- Selecciona un elemento y arrástralo para moverlo.
- Arrastra un control de una esquina para cambiar su tamaño.
- Haz doble clic en el texto, o selecciónalo y edita su contenido en **Properties**, a la derecha.
- En **Layers**, a la derecha, selecciona un elemento y usa las flechas para cambiar su orden; pulsa **×** para eliminarlo.
- Si no hay ningún elemento seleccionado, puedes cambiar el tamaño y el fondo del lienzo en el panel de propiedades de la derecha.

## 4. Fotos y stickers propios

En la pestaña **Images** de la izquierda, selecciona **Add images** para añadir fotos de tu dispositivo.<br>
Si el área central de imagen del perfil inicial está vacía, la foto se coloca allí.<br>
Si ya hay una imagen en el centro, la nueva foto puede reemplazarla.<br>

Para añadir un PNG transparente como elemento decorativo, selecciona **Add PNG stickers**.<br>
El sticker se añade al área de trabajo como una capa.<br>
Puedes moverlo, cambiar su tamaño, reordenarlo o eliminarlo como cualquier otro elemento.<br>

En la parte superior de la pestaña **Games**, elige una plantilla de perfil para aplicarla al área de trabajo.<br>
Abre **Genshin Impact** para ver las imágenes agrupadas por región en este orden:<br>
Travelers → Mondstadt → Liyue → Inazuma → Sumeru → Fontaine → Natlan → Nod-Krai → Snezhnaya.<br>
Busca por región o nombre de archivo y selecciona una imagen para colocarla en el área central.<br>
Abre **TREE of SAVIOR** para ver las imágenes organizadas en carpetas por clase.<br>
Busca por clase o nombre de archivo y selecciona una imagen para colocarla en el área central.<br>

Para recortar una foto con forma circular, de corazón u otra, elige una forma en la pestaña **Frames**<br>
y después añade la foto.<br>
Para cambiar el marco de una foto ya colocada, selecciónala y elige la forma en **Properties**.<br>

Sube únicamente imágenes creadas por ti o que tengas permiso para usar.<br>

## 5. Dibujo a mano y resaltador

1. En la pestaña **Images**, activa **Draw with pen**.
2. Selecciona **Pen** o **Highlighter** y ajusta el color y el grosor.<br>
   También puedes ajustar la opacidad del resaltador.
3. Arrastra sobre el área de trabajo para dibujar.<br>
   Vuelve a seleccionar el botón de dibujo para regresar al modo de selección y movimiento.

## 6. Vista del área de trabajo

- Usa los botones `−` y `+` o el control de zoom para ajustar la vista del lienzo entre el 50% y el 200%. El botón de ajuste devuelve la vista al 100%.
- Pulsa el botón de cuadrícula o la tecla `G` para mostrar u ocultar la cuadrícula de edición.<br>
  La cuadrícula no se incluye en el PNG.
- Para mover un elemento con precisión, selecciónalo y pulsa una tecla de flecha.<br>
  Mantén pulsada `Shift` mientras usas las flechas para moverlo más.

## 7. Guardar y deshacer cambios

El trabajo se guarda automáticamente en el navegador actual.<br>
Los datos guardados automáticamente no se comparten con otros navegadores o dispositivos.<br>

- Selecciona **Save project** para descargar un archivo JSON del proyecto y continuar editándolo más adelante.
- Para continuar en otro dispositivo o navegador, selecciona **Load project** y abre el archivo JSON guardado.
- Usa `Ctrl+Z` / `Ctrl+Y` para deshacer y rehacer.<br>
  En Mac, usa `⌘+Z` / `⌘+Y`.
- Selecciona un elemento y pulsa `Delete` o `Backspace` para eliminarlo.

## 8. Exportar a PNG

Primero añade las imágenes que quieras y organiza el texto y las demás capas.<br>
Combina las capas, añade las marcas con el lápiz o el resaltador y vuelve a combinar las capas.<br>
Antes de exportar, ajusta el zoom al 100% y selecciona **Export PNG**.<br>
Se guarda toda el área de trabajo en una sola imagen PNG, sin los controles de edición ni los bordes de selección.<br>
Si no encuentras la imagen descargada, revisa la lista de descargas del navegador.<br>

Es posible que las imágenes cargadas desde sitios externos no se incluyan en el PNG<br>
debido a la configuración de seguridad de esos sitios.<br>
Si ocurre, guarda la imagen en tu dispositivo, vuelve a añadirla con **Add images** y exporta de nuevo.

## 9. Si no aparecen las imágenes o hay problemas al guardar

Si no aparece una lista de imágenes, prueba a volver a cargar la página.<br>
Si el PNG sigue sin guardarse, selecciona **Download diagnostics** debajo del área de trabajo<br>
para descargar un registro de diagnóstico y adjuntarlo al informar del problema.<br>
