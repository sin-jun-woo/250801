// 1. React 라이브러리를 가져옵니다. JSX 문법을 사용하기 위해 필수적입니다.
import React from "react";
// 2. 이 컴포넌트에 적용할 스타일이 정의된 CSS 파일을 가져옵니다.
import "./Toast.css";

// 3. 'Toast'라는 이름의 함수형 컴포넌트를 정의합니다.
//    - props로 `message`와 `children`을 받습니다. (객체 비구조화 할당 사용)
//    - `message`: 토스트의 상태(예: success, warning)와 관련된 데이터를 담은 객체입니다.
//    - `children`: <Toast> 컴포넌트 태그 사이에 위치하는 자식 요소들을 의미합니다.
//      App.js에서는 <ToastMessage />나 <ToastButton /> 등이 여기에 해당됩니다.
const Toast = ({ message, children }) => {
  // 4. 이 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 5. div 요소를 생성합니다.
    //    - className을 동적으로 설정합니다. `toast`라는 기본 클래스와 함께,
    //      props로 받은 `message.title` 값에 따라 `toast-success`, `toast-warning` 같은 클래스가 추가됩니다.
    //      이를 통해 CSS에서 메시지 종류별로 다른 스타일(예: 배경색)을 적용할 수 있습니다.
    //    - `{children}`: 이 컴포넌트가 감싸고 있는 자식 요소들을 이곳에 렌더링합니다.
    <div className={`toast toast-${message.title}`}>{children}</div>
  );
};

// 6. Toast 컴포넌트를 이 파일의 기본(default) 내보내기로 설정합니다.
//    이렇게 하면 다른 파일에서 `import Toast from './Toast'`와 같이 중괄호 없이 가져올 수 있습니다.
export default Toast;

// --- Named export(이름 지정 내보내기) 예제 코드 ---
// default export는 파일 당 하나만 가능하지만, named export는 여러 개를 내보낼 수 있습니다.
const hello = 10;
const world = 20;
// 7. `hello`와 `world` 상수를 named export 합니다.
//    다른 파일에서 `import { hello, world } from './Toast'`와 같이 중괄호를 사용해 가져올 수 있습니다.
export { hello, world };
