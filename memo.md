===================================================
Stateを作る
===================================================
・[useState] とは、[Reactに新しい機能（Stateを持つ機能）を追加するもの],[状態を覚えるもの]

const [todo, setTodo] = useState("");
　→　todoという状態（state）を作る.その状態を更新するための関数（setTodo）も一緒に作る

- 補足
  const [todo, setTodo] = useState(0);
  初期値が０ならどうでしょう?
  → countは数値を管理するStateなので、最初は0から始めるため初期値を0にしている。

・配列
const [todos, setTodos] = useState([]);
const todos = ["買い物", "勉強", "散歩"];という配列があるとする。
useState([])の([])は、たくさん入る箱のイメージ。箱を作ることで１つの変数に複数のデータを入れられる。

それぞれの役割
const [todo, setTodo] = useState("");　 → todoは、[今入力している1件のTodo]
const [todos, setTodos] = useState([]); → todosは、[追加済みのTodo一覧]

💠コードを言葉で説明できるようにしよう
const [todo, setTodo] = useState("");
→ 「useState("") はStateを作るためのHookです。"" は初期値で、最初は空文字になっています。
useState は「現在の値」と「値を更新する関数」の2つを返します。それを配列の分割代入で todo と setTodo に受け取っています。
todo は現在の値、setTodo は値を更新する関数です。」

💠コードを言葉で説明できるようにしよう
const [todos, setTodos] = useState([]);
→ Todo一覧を管理するStateを作っています。初期値は空の配列です。
useStateは「現在の値」と「値を更新する関数」を配列で返し、それを配列の分割代入でtodosとsetTodosに受け取っています。
補足：なぜ、("")ではなく、([])なのか
→ Todoは1件ではなく複数保存する必要があるので、初期値を空の配列[]にしています。
最初は何も登録されていないため、中身が空の配列になっています。
ReactではStateを直接変更せず、新しい配列を作って更新するため、このような書き方をします。

===================================================
入力をStateに保存
===================================================
<input
value={todo}
onChange={(e) => setTodo(e.target.value)}
/>
💠コードを言葉で説明できるようにしよう
→ inputのvalueに現在のtodoの値を表示します。
ユーザーが入力するとonChangeが動き、イベントオブジェクトから入力された文字（e.target.value）を取得して、
setTodoでtodoの値を更新します。

value={todo}
　→　inputに表示する値をtodoにするという意味

onChange
　→　文字を入力した時、文字を削除したとき、コピー&ペーストした時など入力欄の値が変わるたびに実行される。

e.target.value
ここには何が入っている？　→ 　入力欄の文字が入っている。

onChange={(e) => setTodo(e.target.value)}
　→　入力内容が変わったら、setTodoでtodoを更新する
e.targetはイベントが起きた場所。e.target.valueはそのinputに今入っている文字

===================================================
Todo追加
===================================================
・スプレッド構文
[...fruits, "みかん"]
この ... は「配列の中身を1つずつ取り出して並べてね！」という意味
↓ 以下のようになる
[
"りんご",
"バナナ",
"みかん"
]

if (todo === "") {
return;
}
これは、空のTodoが追加されないようにするため

・Todo一覧に追加する
・setTodos([...todos, todo]);　　役割を分解してみる
①todos
→ 追加済みのTodo一覧。例：["買い物", "勉強"]
②...todos
→ 配列の中身を展開する
③[...todos, todo]
→ 今あるTodo一覧にtodo（今入力しているTodo）を追加した新しい配列を作る。
例：todo = "散歩"なら["買い物", "勉強", "散歩"]になる。
④setTodos(...)
→ 新しくできた配列で todos を更新する！
⬇
・今までのTodo一覧に、今入力しているTodoを追加して更新する という意味。
・現在のTodo一覧をコピーして、新しいTodoを追加した新しい配列を作り、その配列でTodo一覧を更新する　という意味。

💠コードを言葉で説明できるようにしよう
const addTodo = () => {
if (todo === "") {
return;
}

setTodos([...todos, todo]);
setTodo("");
};
→ 「この関数は追加ボタンが押されたときに実行されます。
最初に入力欄が空かどうかを確認し、空なら何も追加せずに処理を終了します。
空でなければ、現在のTodo一覧を展開し、その最後に今入力しているTodoを追加した新しい配列を作ります。
そして setTodos を使ってTodo一覧を更新します。最後に setTodo("") を実行して入力欄を空に戻します。」

===================================================
Todoの削除（filter）
===================================================
filteは条件に合うものだけ残す
filter は「消すものを探す」ではなく、「残すものを選ぶ」という考え方
書く場所は、追加ボタンと削除ボタンは別々の役割なので、addTodo()の下に書く。

const deleteTodo = (index) => {
これは「削除したいTodoの番号を受け取る関数」です。
例えば、deleteTodo(1)なら、1番を削除してねという意味
addTodoは何も受け取らない関数、deleteTodoはindexを受け取る関数

index → idに変更　　　const deleteTodo = (id) => {
これは、削除したいTodoのidを受け取る関数

const newTodos = todos.filter((todo, i) => i !== index);
・コードの意味
const newTodos = → 新しいTodo一覧を入れる箱を作ります。
todos.filter(...) → 条件に合うものだけ残す
(todo, i) → map((todo, index))と同じ意味。i は index の省略形。todo = "買い物" は i = 0
i !== index → 削除したいのがindex = 1だったら…
| i | Todo | `i !== index` | 残す？ |
| 0 | 買い物 | `0 !== 1` → | 残す |
| 1 | 勉強 | `1 !== 1` → | 消す |
| 2 | 散歩 | `2 !== 1` → | 残す |
となり、１だけが消える。
setTodos(newTodos); → 削除後新しく作った配列でTodo一覧を更新しています。

💠コードを言葉で説明できるようにしよう
const deleteTodo = (index) => {
const newTodos = todos.filter((todo, i) => i !== index);

setTodos(newTodos);
};

→ この関数は、削除ボタンが押されたときに実行されます。
削除したいTodoの番号（index）を受け取り、filter() を使ってその番号以外のTodoだけを集めた新しい配列を作ります。
最後に setTodos() でStateを更新することで、画面から対象のTodoが削除されます。

index → idに変更　　　const newTodos = todos.filter((todo) => todo.id !== id);
これは、Todo一覧を1つずつ確認して、削除したいid以外を残した新しい配列を作っています。

===================================================
チェックの切り替え
===================================================
const toggleTodo = (id) => {
const newTodos = todos.map((todo) => {
if (todo.id === id) {
return {
...todo,
copleted: !todo.completed,
};
}

return todo;
});

setTodo(newTodos);
};

・コードの意味
const toggleTodo = (id) => {
→ チェックされたTodoのidを受け取り、そのTodoの完了状態を切り替える関数を作っているという意味

const newTodos = todos.map((todo) => {
なぜmapを使う？
→[map]は[対応させる]という意味。[一つずつ変換すること]
配列の中身を一つずつ取り出してTodo一覧の中身を確認したいから。
filter()は条件に合うものだけ残すから。削除する・残すが目的。
map()は[中身を変更して新しい配列を作る]。completedだけ変えたいので。mapを使う。

if (todo.id === id) {
→ 「今見ているTodo」と「クリックされたTodo」が同じかを確認している。

return {
...todo,
completed: !todo.completed,
};
①return
→ map()に「このTodoを新しい配列の中に入れてね」と渡しているという意味
②...todo
→ 1件のTodoデータをコピー
③completed:
→ 完了・未完了の判断
④!todo.completed
→ 今の状態の逆にする 最初はfalse（未完了）で!falseなので、trueになる。
次に押すとtrue → !true → falseになる。

return todo;
→ 変更しなかったTodoをそのまま返す

setTodos(newTodos);
→ 新しいTodo一覧に変更してください

===================================================
return（画面表示部分）
===================================================
<></> これはFragment（フラグメント） の省略記法です。正式には<Fragment>です。
💠コードを言葉で説明できるようにしよう
→ 「Fragmentは複数の要素を1つにまとめるためのものです。
Reactでは1つの親要素しか返せないため使います。div と違って、実際のHTMLには何も追加されません。」

<Header /> これは「Headerコンポーネントを使えるように準備します。」という意味
💠コードを言葉で説明できるようにしよう
→ <Header /> はHeaderコンポーネントを呼び出しています。
ReactはHeader関数を実行し、そのreturnで返ってきたJSXをこの場所に表示します。

<button onClick={addTodo}>
追加
</button>
💠コードを言葉で説明できるようにしよう
このボタンがクリックされたら addTodo を実行する。この時点では まだ addTodo は実行されません。

補足：（）があるかないかの違い。helloとhello()
hello → 関数そのもの（まだ動かない）
hello() → 関数を実行する（動く！）
() は「関数を実行してください」という合図
onClick={addTodo} は、addTodoという関数をReactに渡している。」→ ボタンがクリックされたら実行するねということ、
onClick={addTodo()} は、画面が表示された瞬間に実行されてしまう。
const deleteTodo = (index) => {　は
deleteTodoはindexが必要な関数なので、そのまま渡すだけではindexを渡せない。
だから() =>で関数を作って、クリックされた時にその行のindexを渡してdeleteTodoを実行している。

===================================================
mapで一覧表示
===================================================
配列の中身を1つずつ取り出して、別の形に変換する
mapでindexが作られる
{todos.map((todo, index) => ( todo のあとにindexを追加。アイテムを番号で受け取れることができる。
なぜ、todos.push(todo);と書かないのはなぜ？
→ push() は元の配列を直接変更するメソッド。Stateを直接変更せず、新しい配列を作って更新するので、mapを使う

<li key={todo.id}>
map() を使うとき、keyが必要。
「どのTodoが追加された？」「どのTodoが削除された？」を判断するため。

<button onClick={() => deleteTodo(index)}>削除</button>
💠コードを言葉で説明できるようにしよう
→ 「クリックされたら、このときの index を渡して deleteTodo(index) を実行してね。」
deleteTodoは削除するTodoのindexを引数として受け取る必要があります。
そのままonClick={deleteTodo}とすると、クリック時に渡すindexが分かりません。
そのため() =>で新しい関数を作り、クリックされた時にその行のindexを渡してdeleteTodo(index)を実行しています。

===================================================
オブジェクトを作る
===================================================
オブジェクトは、「1つのものに、複数の情報をまとめて持たせる箱」
id: Date.now()
→ 現在の時刻をもとにした数値をidとして保存しているという意味

追加
const todo = {
id: 1,
text: "勉強する",
. completed: false,
};

表示
{
todo.text;
}
これは文字ではなく、オブジェクト（情報のまとまり）という箱となる。
なぜ、textか → 「todoという箱の中のtextというデータを取り出して」

===================================================
完了したら取り消し線をつける
===================================================
Reactでは条件によって表示を変える時、{ 条件 ? A : B }を使う

<li className={todo.completed ? "completed" : ""}></li>
→ もし todo.completed が true なら "completed" を付ける。false なら何も付けない

===================================================
EnterキーでTodo追加
===================================================
関数定義
入力したらEnterキーでTodo追加
const handleSubmit = (e) => { ①
e.preventDefault(); ②
addTodo(); ③
};
①フォームが送信されたときに実行する関数を作る。
②フォームを送信したときのブラウザのデフォルト動作（画面の再読み込み）を止めています。
③今まで作った addTodo を実行

画面表示

<form onSubmit={handleSubmit}>
<input value={todo} onChange={(e) => setTodo(e.target.value)} />
<button type="submit">追加</button>
</form>

type="submit"は、「フォームを送信するボタンですよ」という意味

===================================================
未完了〇件・完了〇件を表示
===================================================
【未完了】
💠コードを言葉で説明できるようにしよう
const activeTodos = todos.filter((todo) => {
return todo.completed === false;
});

const activeTodos =
→ 未完了のTodoを入れておくための変数を作っています。
activeTodos の中には未完了のTodoの配列が入ります。

todos.filter(...)
→ 条件に合うTodoだけを集めて新しい配列を作っています

todo.completed === false
→ そのTodoが未完了（completedがfalse）か確認している。

activeTodos.length
→ 未完了のTodoが何件あるか確認

【完了】
💠コードを言葉で説明できるようにしよう
const completedTodos = todos.filter((todo) => {
return todo.completed === true;
});

const completedTodos =
→ 完了したTodoだけを保存する変数

・リファクタリング とは、[動くコードをもっと読みやすく、保守しやすいコード」に改善する作業]
・フック(Hook)」とは、[必要な機能を後から付け足せる仕組み]
　Reactコンポーネントを「スマホ」だとすると、Reactコンポーネントができることは「画面を表示すること」だけ。
　そこに「useState」をつ付けると「状態を覚えられる」。「useEffect」を付けると、「タイミングに合わせて処理を実行できる」になる・
　つまり、フック = [Reactに新しい能力を追加する道具]

===================================================
LocalStorage対応（ブラウザを閉じてもTodoが消えない）
===================================================
・[LocalStorage]とは、[ブラウザの中にデータを保存できる場所]
・useEffect()というフックを使う
・[useEffect]とは、[タイミングに合わせて処理を実行できる]
・todos変更　→ LocalStorageへ保存　する流れ

useEffect(() => {
console.log("useEffectが動きました!");
}, []);
・最後の[]は、[依存配列]という。[いつuseEffectを動かすか決めるもの]

↓　書き換える
useEffect(() => {
console.log("todosが変わりました");
}, [todos]);
この[todos]は、[todosが変わったら実行してください],[todosを監視してください！]という意味、
じゃあ、const [todo, setTodo] = useState("");では動く？？
→ [動かない]。useEffectを見ているのは[todos]だから

例えば。。。
useEffect(() => {
}, [todos]);
→ [todosが変わったら動く]

useEffect(() => {
}, [todo]);
→ [入力欄が変わるたびに動く]

useEffect(() => {
}, []);
→ [最初の1回だけ動く]

↓　書き換える（LocalStorageを使ってみよう！）
useEffect(() => {
localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

💠コードの意味
localStorage.setItem
→ [ブラウザにデータを保存する]

"todos"
→ [保存する名前（キー）ロッカーの名前札みたいなもの]

JSON.stringify(todos)
→ [todosを保存できる文字列に変換する],[配列を文字列に変換する]
LocalStorage は[文字列しか保存できません。]
なので、配列のtodosをJSON.stringify()を使って[文字列に変換しています]
JSON.stringify()　＝　[JSON形式の文字列にする]

・なぜ「JSON」って書くの？
→ 「JSON」は[JavaScriptの機能ではありません]
　　JSONは[データの書き方（ルール・形式）の名前]です。JavaScript Object Notationと言います.
　　JSON.stringify()は、[JavaScriptのデータをJSON形式の文字列にしてください]という意味。

・stringifyって何？
→ [文字列（String）] + [-ify（～にする）]という意味
　つまり、[文字列にする]という意味

===================================================
保存したTodoを読み込む
===================================================
JSON.parse()
→ parseは、[解析する,読み取る]という意味。
JSON.parse()は、[JSON文字列を解析して元のデータに戻してください]という意味。

画面表示　→　LocalStorageを見る　→ 保存されているTodoを取り出す　→　setTodos()　→　画面表示　という流れ。
次は、取り出したものを配列に戻す作業をする。

useEffect(() => {
const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos);
      setTodos(parsedTodos);
    }

}, []);
💠コードの意味
const savedTodos = localStorage.getItem("todos");
→ [LocalStorageから"todos"を探して取り出してください。それをsavedTodosに入れる]という意味

if (savedTodos)
→ [保存されたTodoがありますか？]と確認しています
初めてアプリを開いた人は、保存データはなしですよね。だからここで確認をしています。

const parsedTodos = JSON.parse(savedTodos);
→ savedTodosは、"[{"id":1,...}]"という文字列です。
　でもReactで使いたいのは配列なので、[JSON.parse()]で[配列に戻します]

setTodos(parsedTodos);
→ Reactの[Stateを更新]しています。

savedTodosは、[文字列]
parsedTodosは、[配列]

正しい挙動をしない。。Todo追加　→ LocalStorage保存　→ 更新　→ Todo消える。。。
原因確認
・LocalStorageを確認
・App.jsxを確認
・コンソールログを見る
↓
原因は、[StrictMode]
main.jsxに記述しているStrictModeを削除したら正常の動きになった。
StrictModeは、[バグを見つけやすくするための開発モード]

===================================================
TodoListコンポーネントを作ろう！
===================================================
TodoListの役割
・表示する　
・チェックを切り替える　
・削除する

App（親）
├ displayTodos
├ toggleTodo
└ deleteTodo
↓
必要なものだけ渡す。
↓
TodoList（子）
[displayTodos]
[toggleTodo]
[deleteTodo]

componentsフォルダに[TodoList.jsx]を作成。

<TodoList
  displayTodos={displayTodos}
  toggleTodo={toggleTodo}
  deleteTodo={deleteTodo}
/>
上記はApp.jsxのどこに書くのが良いか
まずは、役割を考えてみよう！

<form>は、入力する　→　追加する
<ul>は、一覧を表示する　→　チェックする　→　削除する
だから、TodoListコンポーネントは<ul>を担当！
<form>の下に書こう！

・構成イメージ
App
├ Header
├ Form
└ TodoList
└ ul

===================================================
TodoListコンポーネントへ引っ越ししよう！
===================================================
今の TodoList.jsx は、以下を知っている状態です。
[displayTodos]
[toggleTodo]
[deleteTodo]

・App.jsx（親）
<TodoList
  displayTodos={displayTodos}
  toggleTodo={toggleTodo}
  deleteTodo={deleteTodo}
/>

・TodoList.jsx（子）
const TodoList = ({
displayTodos,
toggleTodo,
deleteTodo,
}) => {

    ↓

子は[displayTodos]しか知りません。
だから、[displayTodos.map(...)]になります。

では、App.jsxの<ul></ul>部分を[TodoList.jsx]に引っ越ししましょう
１、App.jsxhの<ul></ul>は全部削除。代わりに、下記を書きましょう
<TodoList
  displayTodos={displayTodos}
  toggleTodo={toggleTodo}
  deleteTodo={deleteTodo}
/>
そして、一番上に[import TodoList from "./components/TodoList";]を追加しましょう
忘れやすいので注意！

💠[親がデータを持ち、子は受け取って表示する]を意識することが重要！
💠[子コンポーネントは親から渡されたものしか使えない]
💠[Headerコンポーネント]と[TodoListコンポーネント]　の違い
const Header = () =>
このHeaderは[何も受け取っていない]。だから、これでOK

TodoListは、
const TodoList = ({
displayTodos,
toggleTodo,
deleteTodo,
}) =>
となっている。

Headerは、[何も受け取らない],[propsなし],[ただ表示する]
TodoListは、[データを受け取る],[propsあり],[データを使って表示する]

===================================================
TodoItemコンポーネントを作ろう！
===================================================
TodoList の中にも、まだ役割が2つある。
├ Todoを繰り返し表示する
└ Todo1件を表示する

最終的にこんな構成にしたい
[親→子→孫コンポーネントという構成]
├ Header
├ TodoForm
└ TodoList
│
├ TodoItem
├ TodoItem
├ TodoItem
└ TodoItem

<ul> = 一覧全体
<li> = Todo1件
Appは「社長」　→ 全部管理
TodoListは「リーダー」　→ Todo一覧を受け取って、TodoItemへ渡す。
TodoItemは「担当者」　→ Todo1件だけ担当。

データの流れ
App.jsx
│
├── todos（State）
├── toggleTodo()
├── deleteTodo()
│
│ propsで渡す
▼
TodoList.jsx
│
├── displayTodos.map(...)
│
│ Todoを1件ずつ渡す
▼
TodoItem.jsx
│
├── todo
├── toggleTodo
└── deleteTodo
つまり、[Appがデータを持つ],[TodoListが一覧にする],[TodoItemが1件表示する]という役割分担

===================================================
TodoItem.jsx を作ってみよう！
===================================================
✅①componentsフォルダに[TodoItem.jsx]を作成
✅②雛形を書く。（構成はTodoList.jsxと同じ）
　　└ TodoItemは、[todo,toggleTodo,deleteTodo]を受け取ります。
✅③TodoItemの中に <li> を書く。
　　└ TodoItem.jsx に、今までTodoList.jsxに書いていた<li>を移動する。
✅④TodoList.jsxを、以下のように書き換える。

{displayTodos.map((todo) => (
<TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
      />

✅⑤TodoList.jsx の一番上に　import TodoItem from "./TodoItem";　を追加する。
└ 同じフォルダにあるので、./components/TodoItemではなく、[./TodoItem]
💠なぜ key は TodoItem に書かないの？
key は、displayTodos.map(...)のためのものです。
displayTodos.map(...)を見て、１番目、２番目、３番目を管理している。
だから、<TodoItem key={todo.id} />に付ければ十分。

💠コンポーネント分割のコツ
・[その部品に関係する見た目や処理は、その部品の中に置く]
TodoList → 一覧を作る
TodoItem → 1件の見た目を作る
という役割分担

===================================================
TodoFormコンポーネントを作ろう！
===================================================
以下の構成にします。
App
│
├ Header（タイトルを表示）
├ TodoForm（入力フォーム）
└ TodoList（Todo一覧）
└ TodoItem（1件表示・チェック・削除）

✅①まずは、componentsフォルダ内に[TodoForm.jsx]を作成

・TodoFormが受け取るものは？
[todo],[setTodo],[handleSubmit]の3つ
TodoFormの役割は、入力する　→　追加する
なので、必要なのは、
[入力欄の値（todo）]
[入力内容を更新（setTodo）]
[追加処理（handleSubmit）]
✅②分割代入を書く
なので、{ ... }　の中には、[todoとsetTodoとhandleSubmit]が入る。
const TodoForm = ({ todo, setTodo, handleSubmit }) => {
return <></>;
};

export default TodoForm;

💠[コンポーネント分割]とは…「コードの場所を変える」ことであって、「動きを変える」ことではない
だから、ボタンの動きやEnterキーで追加、入力欄の動きこれらは何も変わりません。
変わるのは、[どのファイルに書いてあるか]だけ

✅③App.jsxの<form>を[TodoForm.jsxに移動]する。
　App.jsxには以下を記述する。
<TodoForm　todo={todo}　setTodo={setTodo}　handleSubmit={handleSubmit}/>

✅④App.jsxファイルのにimportを追加

===================================================
Todo編集機能を作ろう！
===================================================
✅①編集機能を作るために、[新しくStateを追加]します。  
 const [editingId, setEditingId] = useState(null);
・Idをつけた方が、[今編集中のTodoのIDなんだな]と、名前を見ただけで何が入っているか分かる
・初期値は[null]です。[0]だと、IDが0のTodoを編集中？と勘違いしてしまう。
　なので、[何もない]という意味のnullを使います。

✅②編集中の入力欄を表示させたい。[表示を切り替える]
表示を切り替えるには、[条件分岐]を使う。
if (...)　または　条件 ? A : B　といった感じ。以下のような条件を書く。
editingId === todo.id
[このTodoが編集中かどうか]を判断したいので、[編集中のID]と[今表示しているTodoのID]を比べます
例えば、編集ボタンを押すと、editingId = 2 になり、Reactは1件ずつ見ていきます。
買い物　editingId === todo.id
　　　　2 === 1
　　　　→ false　普通に表示

洗濯　　2 === 2
　　　　→ true　[入力欄を表示！]

掃除　　2 === 3
　　　　→ false　普通に表示

✅③編集ボタンを押したら、[Todoが編集モード]に
setEditingId(todo.id);
これで、編集モードになります。何故、todo.idを入れるか
editingIdは[「編集中のTodoのID」を保存するState]です。
例えば、
ID: 1 買い物
ID: 2 洗濯
ID: 3 掃除
ここで「洗濯」の編集ボタンを押すと…
setEditingId(todo.id);　
↓
setEditingId(2);　になります。
すると、[editingId = 2;]になります。

✅④そして、[Todoを1件ずつ判定]していきます。
editingId === todo.id

・ここまでの流れ
編集ボタンを押す
↓
setEditingId(todo.id)
↓
editingId が更新される
↓
Reactが再レンダリングする
↓
editingId === todo.id を判定する
↓
そのTodoだけ入力欄になる

⭐️実装してみよう！
✅①まず App.jsx に新しいStateを追加
const [editingId, setEditingId] = useState(null);

✅②TodoListへpropsを渡す
<TodoList
    displayTodos={displayTodos}
    toggleTodo={toggleTodo}
    deleteTodo={deleteTodo}
  />

ここに新しく[editingId],[setEditingId]を追加
TodoListは編集ボタンを持っているので、編集ボタンを押せるようにするには、この2つのpropsが必要
App → TodoList → TodoItem という順番でpropsが渡っていく。
editingId={editingId}
setEditingId={setEditingId}
なぜ、両方渡すの？
editingId={editingId}　は　[「今どのTodoを編集しているか」を知るため]　
setEditingId={setEditingId}　は　[「編集ボタンを押したらeditingIdを変更する」ために必要]
[現在の状態を知る],[状態を変更する]という役割分担になっている。
[Stateと更新関数をセットで渡す]ことがとても多い

✅③TodoItemに編集機能を渡す
[editingId] と [setEditingId]を渡しましょう
<TodoItem
    key={todo.id}
    todo={todo}
    toggleTodo={toggleTodo}
    deleteTodo={deleteTodo}
    editingId={editingId}　←←　追加
    setEditingId={setEditingId}　←←　追加
  />

役割は以下の通り
| props | 何のため？  
| -------------- | -----------------  
| [editingId] | 自分が編集中か判断する  
| [setEditingId] | 編集ボタンを押したら編集状態にする

✅④TodoItem.jsx の[受け取り口を変更]する
const TodoItem = ({
todo,
toggleTodo,
deleteTodo,
editingId,　←←　追加
setEditingId,　←←　追加
}) => {

✅⑤[編集用Stateを作成]する
setEditingText(todo.text);
編集ボタンを押した瞬間に、編集用の入力欄には[最初から現在のTodoの内容が入っていて欲しい]ので、
[todo.text]を入れます。

編集機能に必要なStateは4つ。　　　　　　　　　　　　　　　　　 役割
const [todo, setTodo] = useState(""); → [新規追加フォームの入力内容],[新しいTodoを入力する箱]
const [todos, setTodos] = useState([]); → [Todo一覧のデータ],[Todo一覧を入れる箱]
const [editingId, setEditingId] = useState(null); → [今どのTodoを編集中か]
const [editingText, setEditingText] = useState(""); → [編集フォームの入力内容],[編集中の文字を入れる箱]
💠追加フォームと編集フォームは役割が違うからStateも分ける

✅⑥[編集ボタンを追加]する
<button onClick={() => setEditingId(todo.id)}>編集</button>
例えば、「洗濯」の編集ボタンを押すと　setEditingId(2);　になります。
するとStateは、editingId = 2;　になります。
もう一つ、編集画面になったら、最初から[買い物]と表示させたい。
そのためには、editingTextに買い物を入れる必要がある。
setEditingText(todo.text)
これで、[入力欄に最初から表示する文字を準備]することができる。

<button
onClick={() => {
setEditingId(todo.id);　　← [どのTodoを編集するかを記録する]
setEditingText(todo.text); ←　[入力欄に最初から表示する文字を準備する]
}}
　>
編集
</button>

✅⑦編集ボタンを押すと、[表示が切り替える]
通常時  
　　☐ 買い物  
　　[編集]　削除

↓ 編集ボタンを押すと...

編集時
　　☐ [買い物 ]　　
　　[保存]　削除　　
に切り替わるようにしたい。

[true]なら editingId === todo.id が　[入力欄と保存ボタンを表示]
[false]なら editingId === todo.id が　[Todoの文字と編集ボタンを表示]

↓ 　条件分岐を書く

[今編集中のID]と[表示中のTodoのID]を比べる式
editingId === todo.id

  <li>
    {editingId === todo.id ? (
      // 編集画面
    ) : (
      // 通常画面
    )}
  </li>

まずは、編集画面を書いてみよう。
表示されるのは、[入力欄],[保存ボタン],[削除ボタン]です。

[入力欄]
<input
value={editingText}
onChange={(e) => setEditingText(e.target.value)}
/>

<input />は自己終了タグなので、
<input
〜〜〜〜
〜〜〜〜
/>
と書きます。<input />　<img />　<br />　などはこの書き方

[保存ボタン]
例えば、"買い物"　→　"スーパーで買い物"　に変更して保存したいとします。
このとき、何を更新する必要がありますか？　それは、[todos]です。
この中身は、
[
{ id: 1, text: "買い物" },
{ id: 2, text: "洗濯" }
]

編集すると、editingTextは　"スーパーで買い物"　になります。
editingText は「入力中の文字を一時的に持っているメモ帳」みたいなもの
保存ボタンを押して、setTodos(...)を実行して"スーパーで買い物"に更新します。￥

では、todosを更新するため、[todos.map(...)]を使います。
map()は、配列を1件ずつ取り出すものです。Todoを1件ずつ見ていきます。
例えば、
１件目のtodo　{ id: 1, text: "買い物" }
２件目のtodo　{ id: 2, text: "洗濯" }
３件目のtodo　{ id: 3, text: "掃除" }

if (todo.id === editingId)
これは、editingId === todo.idでも結果は同じ。
todo.id === editingId　の書き方だと、
[見ているTodoのID] と [編集中のID] は同じ？という順番の方が読みやすいためこちらを採用

const saveTodo = () => {
const newTodos = todos.map((todo) => {
if (todo.id === editingId) {
}
});

　[新しいTodoに作り替える]必要があります。
return {
...todo,
text: editingText,
};
[元のオブジェクトを書き換えず]に、[新しいオブジェクト]を返します。
[textだけを変えます]。

今のTodoが
{
id: 1,
text: "買い物",
completed: false
}

だとしたら、editingText = "スーパーで買い物"にするため、新しいTodoを作る。

{
id: 1,
text: "スーパーで買い物",　　← 変わったのはm[text]だけになる。
completed: false
}

そして、編集しないTodoはそのまま返すので、ifの外に　
return todo;
を書きます。

保存できたら、[編集モードを終了]したいので、
setEditingId(null);

イメージは、
編集前　editingId　→ 　null
⬇ 編集ボタンを押す
editingId　→ 2
⬇　保存ボタンを押す
editingId →　null　で[編集中のIDを元に戻す]

nullに戻さないと、editingId = 2　→ true と判断し続けます。
[保存したのに編集画面のまま]になってしまう。
なので、編集が終わったら、setEditingId(null);を実行して、
[editingId=nullに戻します]
null === 2 → false もう編集中じゃないと判断して通常画面に戻してくれる。

editingId は[編集しているTodoのID]を覚えているだけ
編集開始 → IDを入れる
編集終了 → IDを空にする（null）という流れ

では、保存ボタンにつなげて実際に動かしましょう
[ボタンが押されたらsaveTodoを実行]
　<button onClick={saveTodo}>保存</button>

    {editingId === todo.id ? (
      <>
        <input
          onChange={(e) => setEditingText(e.target.value)}
        />
        <button onClick={saveTodo}>保存</button>
      </>
    ) : (
      <>
        {todo.text}

        <button onClick={() => deleteTodo(todo.id)}>削除</button>

        <button
          onClick={() => {
            setEditingId(todo.id);
            setEditingText(todo.text);
          }}
        >
          編集
        </button>
      </>
    )}

===================================================
フィルター機能を追加しよう！
===================================================
・useState・filter()・条件分岐　を使う

✅①表示状態を管理するStateを追加
・App.jsx　に　追加する
const [filter, setFilter] = useState("all");  
・これは、以下を管理します。最初は[全部表示したいので"all"]にします。
all → すべて表示
active → 未完了だけ表示
completed → 完了だけ表示

✅②表示用Todoを作る
const displayTodos = [...activeTodos, ...completedTodos];
ここを変更します。
↓
const displayTodos = todos.filter((todo) => {
if (filter === "active") {
return todo.completed === false;
}

if (filter === "completed") {
return todo.completed === true;
}

return true;
});

💠コードの意味
const displayTodos = todos.filter((todo) => {
・filter() は[条件に合うものだけを取り出して、新しい配列を作る]メソッドです

    if (filter === "active") {
    return !todo.completed;
    }

・filter が ["active"]なら
if (filter === "active") {
return todo.completed === false;
}
todo.completed = false　なら　return [true]; になる。
つまり、この[Todoは残す]
todo.completed = true なら　return [false];　になる。
つまり、この[Todoは除外する]

・filter が ["completed"]なら
if (filter === "completed") {
return todo.completed === true;
}
今度は逆になる。[完了だけ残ります]。

filterが[all]なら
return true; になる。
[このTodoは残してください（表示してください）]という意味

💠filter()のルール
return true;　[配列に残す（表示する）]
return false; [配列から除外する（表示しない）]

✅③ ボタンを追加
App.jsxの<TodoForm>の下に追加

  <div>
    <button onClick={() => setFilter("all")}>
      すべて
    </button>

    <button onClick={() => setFilter("active")}>
    未完了
    </button>

    <button onClick={() => setFilter("completed")}>
    完了済み
    </button>

  </div>

filter と setFilter は App.jsx で作っています。
const [filter, setFilter] = useState("all");
なので、App.jsxに書きます。
