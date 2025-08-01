// 1. React 라이브러리를 가져옵니다. JSX 문법을 사용하기 위해 필수적입니다.
import React from "react";

// 2. 'ToastMessage'라는 이름의 함수형 컴포넌트를 정의합니다.
//    - 부모 컴포넌트로부터 `message` 객체를 props로 전달받습니다.
//    - 객체 비구조화 할당(`{ message }`)을 사용하여 props 객체에서 message 속성을 바로 추출합니다.
const ToastMessage = ({ message }) => {
  // 3. 이 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 4. 메시지 전체를 감싸는 <main> 태그입니다.
    //    className="toast__message"를 통해 CSS 스타일을 적용합니다.
    <main className="toast__message">
      {/* 5. 메시지의 제목을 표시하는 <header> 태그입니다.
           props로 받은 message 객체의 title 속성값을 보여줍니다. */}
      <header className="toast__message-title">{message.title}</header>
      {/* 6. 메시지의 본문 내용을 표시하는 <p> 태그입니다.
           props로 받은 message 객체의 text 속성값을 보여줍니다. */}
      <p className="toast__message-text">{message.text}</p>
    </main>
  );
};

// 7. ToastMessage 컴포넌트를 이 파일의 기본(default) 내보내기로 설정합니다.
//    이를 통해 다른 파일에서 `import ToastMessage from './ToastMessage'`와 같이 가져와 사용할 수 있습니다.
export default ToastMessage;
