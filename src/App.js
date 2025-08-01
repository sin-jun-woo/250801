// 1. 전역 스타일을 위한 App.css 파일을 가져옵니다.
import "./App.css";
// 2. 재사용 가능한 UI 컴포넌트들을 가져옵니다.
import Toast from "./components/Toast";
import ToastMessage from "../src/components/ToastMessage";
import ToastButton from "../src/components/ToastButton";
// 3. Toast.js 파일에서 '이름 지정 내보내기(named export)'된 hello, world 변수를 가져옵니다.
//    default export가 아닌 변수/함수는 중괄호 `{}`를 사용해 가져옵니다.
import { hello, world } from "./components/Toast";

// 4. App이라는 이름의 메인 컴포넌트를 정의합니다.
function App() {
  // 5. 화면에 표시할 토스트 메시지들의 데이터를 배열로 정의합니다.
  //    각 객체는 메시지의 종류(title)와 내용(text)을 담고 있습니다.
  const messageArray = [
    {
      title: "success",
      text: "Right On! Your account has been updated.",
    },
    {
      title: "warning",
      text: "Hmmm! Something doesn`t look right.",
    },
    {
      title: "error",
      text: "Uh Oh! Something went terribly wrong.",
    },
  ];

  // 6. 이 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    // 7. 전체 컴포넌트를 감싸는 div 요소입니다. CSS 클래스 'wrapper'가 적용됩니다.
    <div className="wrapper">
      {/* 8. 첫 번째 토스트 메시지 (Success) */}
      {/* Toast 컴포넌트에 messageArray의 첫 번째 객체를 'message'라는 prop으로 전달합니다. */}
      <Toast message={messageArray[0]}>
        {/* Toast 컴포넌트의 자식으로 ToastMessage와 ToastButton을 전달합니다. */}
        {/* 이 자식 요소들은 Toast 컴포넌트 내부에서 'children' prop으로 접근할 수 있습니다. */}
        <ToastMessage message={messageArray[0]} />
        {/* 이 ToastButton은 현재 주석 처리되어 화면에 나타나지 않습니다. */}
        {/* <ToastButton /> */}
      </Toast>

      {/* 9. 두 번째 토스트 메시지 (Warning) */}
      <Toast message={messageArray[1]}>
        <ToastMessage message={messageArray[1]} />
        <ToastButton />
      </Toast>

      {/* 10. 세 번째 토스트 메시지 (Error) */}
      {/* 한 컴포넌트 안에 여러 개의 자식 컴포넌트를 넣을 수 있습니다. */}
      <Toast message={messageArray[2]}>
        <ToastMessage message={messageArray[2]} />
        <ToastButton />
        <ToastButton />
      </Toast>

      {/* 11. Named export로 가져온 변수를 화면에 렌더링하는 예제입니다. */}
      {hello}
      {world}
    </div>
  );
}

// 12. App 컴포넌트를 이 파일의 기본(default) 내보내기로 설정합니다.
//     index.js에서 이 컴포넌트를 가져와 화면에 렌더링하게 됩니다.
export default App;
