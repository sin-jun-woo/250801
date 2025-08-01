// 1. React 라이브러리를 가져옵니다. JSX 문법을 사용하기 위해 필수적입니다.
import React from "react";

// 2. 'ToastButton'이라는 이름의 함수형 컴포넌트를 정의합니다.
//    이 컴포넌트는 현재 아무런 props(속성)도 받지 않습니다.
const ToastButton = () => {
  // 3. 이 컴포넌트가 렌더링할 JSX를 반환합니다.
  //    - <button> HTML 요소를 생성합니다.
  //    - className="toast__button": CSS 스타일을 적용하기 위한 클래스 이름입니다.
  //      (Toast.css 파일에 해당 스타일이 정의되어 있습니다.)
  //    - "Dismiss": 버튼에 표시될 텍스트입니다.
  return <button className="toast__button">Dismiss</button>;
};

// 4. ToastButton 컴포넌트를 이 파일의 기본(default) 내보내기로 설정합니다.
//    이를 통해 다른 파일에서 `import ToastButton from './ToastButton'`과 같이 가져와 사용할 수 있습니다.
export default ToastButton;
