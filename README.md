# 강의 파일 전송

브라우저만으로 두 기기가 파일을 직접 주고받는 웹페이지입니다.

- `index.html` : 실제로 쓰는 페이지 (빌드 결과)
- `src.html` : 고칠 때 편집하는 원본
- `build.js` : `src.html`에 PeerJS 1.5.5를 넣어 `index.html`을 만듭니다. `npm pack peerjs@1.5.5`로 받은 `dist/peerjs.min.js` 경로를 넘겨 주세요.

처음 연결할 때만 PeerJS 공개 서버를 쓰며, 파일은 두 기기 사이에서 직접 전송됩니다.
