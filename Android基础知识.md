Android框架：
1.应用层：例如安装的应用程序
2.应用框架层：活动，内容，资源，位置，通知，包，电话管理器，视图系统
3.系统运行库层：
    函数库（Libraries）：系统C库，通信，2d,3d图形渲染，网页浏览引擎，小型数据库。
    系统运行时（Android Runtime）：核心库提供API例如：android.net，android.os、android.media，虚拟机，dex文件优化，寄存器                                                                                                             
4.Linux内核

面向对象的三大特性
继承：继承是一种类与类之间的关系，它允许一个类（子类）继承另一个类（父类）的属性和方法，子类可以复用父类的功能，并扩展新功能。

封装：每个对象都包含它能进行操作所需要的所有信息，这个特性称为封装

多态： 多态允许对象以多种形式出现，即同一个方法在不同对象中的表现不同。多态通常通过 方法重写（Override）和 方法重载（Overload）实现。

多态的实现：继承/接口 +重写+向上转型

父类为啥可以引用子类创建的对象
1.里氏替换原则
2.向上转型

特性​​	​​                            抽象类​​	​​                                          接口​​
方法实现	       可包含抽象和具体方法	             默认抽象，Java 8+ 支持默认方法
成员变量	            普通变量、常量	                          仅 public static final 常量
继承/实现	   单继承（extends）  	            多实现（implements）
构造方法	                 有	                                                                  无
设计目的	     代码复用，表示“是什么”	          定义契约，表示“能做什么”
多态支持	            通过继承	                                                         通过实现

如果你想要创建一个基础类，它定义了某些方法的默认行为，同时允许子类根据需要覆盖这些方法，抽象类就非常适用。

定义一组应该由多个类实现的方法，但这些类之间没有共同的类层次结构时，接口就非常有用。（事件监听，系统服务，系统架构，网络请求）


特性​​	​​             重载（Overload）​​	​​                                    重写（Override）​​
​​作用范围​​	         同一个类中	                                                  父子类之间（继承）
​​方法签名​​	      必须不同（参数列表不同）	                                       必须相同
​​绑定时机​​	      编译时（静态绑定）	                                    运行时（动态绑定）
​​返回类型​​	         可不同	                                                     必须相同（或子类兼容类型）
​​访问权限​​	         无限制	                                                                   子类不能更严格
​​异常​​	                无限制	                                                                   子类不能抛出更宽泛的异常
​​目的​​	          提供同一功能的多种实现方式	                                    修改或扩展父类行为



activity：活动的7大生命周期，4种生命状态，4种启动模式
四种状态:运行，暂停，停止，销毁；
七大方法：oncreate(),onstart(),onresume(),onpause(),onstop(),ondestory(),onrestrat();
完整生存期，可见生存周期，前台生存周期
显示和隐式启动的区别：显示启动用于活动之间的跳转，隐式启动无明确的目的，通过Action或者过滤器中的category启动，可以启动其他程序，例如启动百度等网站，拨打电话。
intent的数据传递和数据返回通过匹配传入的请求码，处理返回的数据利用intent返回上一级；
四种启动模式；标准，栈顶复用，栈内服用，单实例模式

onStart()通常作用于用户初始化APP，或onStop()方法之后(用户按下home键，activity变为后台)之后用户再切回这个activity就会调用onRestart()然后调用onStart()，在OnStart()方法在被调用的时候，Activity已经可见，但是此时的Activity尚未出现在前台，不能与用户进行交互可理解为Activity已经出现了，但是我们无法与其进行交互;
onResume()是onPaused()（activity被另一个透明或者Dialog样式的activity覆盖了）之后dialog取消，activity回到可交互状态，调用onResume()，简单地讲OnResume()就是使OnStart()方法之后的Activity变为可交互的状态;


service：是否在同一进程，startservice生命周期onCreate()，onStartCommand()，onDestroy()
bindservice生命周期，onCreate() → onBind() → （运行，与组件交互） → onUnbind() → onDestroy()
前台Service​​：通过startForeground()显示通知，避免被系统回收。


broadcastReciver:有序广播和异步广播，静动态注册（BOOT_COMPLETED），优先级，跨进程
广播：标准广播：异步，在广播发出之后，所有的广
播接收器几乎都会在同一时刻接收到这条广播消息，因此它们之间没有任何先后顺序可
言。这种广播的效率会比较高，
          有序广播：同步，在广播发出之后，同一时刻只
会有一个广播接收器能够收到这条广播消息，当这个广播接收器中的逻辑执行完毕后，
广播才会继续传递。所以此时的广播接收器是有先后顺序的，优先级高的广播接收器就
可以先收到广播消息，并且前面的广播接收器还可以截断正在传递的广播，这样后面的
广播接收器就无法收到广播消息了
注册广播的方式一般有两种，在代码中注册
和在 AndroidManifest.xml 中注册，其中前者也被称为动态注册（例如发送广播网络是否中断），后者也被称为静态注册
静态注册实现开机启动


ContentProvider：跨进程，插入更新删除查询，ContentProvider 是数据提供者，负责存储和提供数据
ContentResolver 是客户端接口，用于访问 ContentProvider 的数据


thread:生命状态，线程安全，阻塞状态的方法和情景，死锁问题

实现的方式：继承Thread类（复用性差，高度耦合），实现Ruanable接口（复用性高，低耦合），实现callable,使用线程池


生命状态：就绪，运行，阻塞，等待，死亡。
                             调用start()方法后进入运行态，线程试图获取一个被其他线程持有的对象锁时的状态只发生在同步代码块/方法中，调用wait,join等方法这个时候处于等待状态

死锁问题：互斥，占用资源，循环等待，非抢占条件


Handler 是 Android 中用于线程间通信的机制主要作用：在不同线程间发送和处理消息
核心组件：Handler、Message、MessageQueue、Looper
由于在子线程中更新 UI 所导致的，消息异步机制。
1. Message 
Message 是在线程之间传递的消息，它可以在内部携带少量的信息，用于在不同线程之间交
换数据。我们使用到了 Message 的 what 字段，除此之外还可以使用 arg1 和 arg2 字
段来携带一些整型数据，使用 obj 字段携带一个 Object 对象。
2. Handler 
Handler 顾名思义也就是处理者的意思，它主要是用于发送和处理消息的。发送消息一般是
使用 Handler 的 sendMessage()方法，而发出的消息经过一系列地辗转处理后，最终会传递到
Handler 的 handleMessage()方法中。
3. MessageQueue 
MessageQueue 是消息队列的意思，它主要用于存放所有通过 Handler 发送的消息。这部分消
息会一直存在于消息队列中，等待被处理。每个线程中只会有一个 MessageQueue 对象。
4. Looper 
Looper 是每个线程中的 MessageQueue 的管家，调用 Looper 的 loop()方法后，就会进入到
一个无限循环当中，然后每当发现 MessageQueue 中存在一条消息，就会将它取出，并传递到
Handler 的 handleMessage()方法中。每个线程中也只会有一个 Looper 对象。

handler：分在主线程和子线程之中，looper在主线程中创建不需要已经初始化了，子线程中需要创建（looper.prepar()）
将子线程中的任务抛丢到主线程runOnUiThread，view.post()
线程安全：主线程组件初始化在oncreate（）方法 没有加锁会造成线程竞争。
UI 渲染需要单线程协调​​
屏幕刷新率通常是 60Hz（每 16ms 一帧），主线程（UI 线程）需要在这一时间内完成：
处理用户输入（如点击事件）
计算布局（measure/layout/draw）
执行 UI 更新（如 View.invalidate()）
如果允许多线程更新 UI，可能导致渲染逻辑冲突，降低性能甚至卡顿。


单例模式：概念（确保一个类只有一个实例，并提供一个全局访问点来访问该实例。），懒汉式（懒加载），饿汉式（非懒加载，类加载时就初始化），双重锁（volatile 和synchronized  ），静态内部类


观察者模式：概念（观察者模式（Observer Pattern）是一种行为型设计模式，它定义了对象之间一对多的依赖关系，使得当一个对象（被观察者）的状态发生改变时，所有依赖它的对象（观察者）都会自动收到通知并更新。）


内存泄露：概念，类型：单例模式持有activity的上下文，handler未正确时使用，资源未正确释放，广播注册没注销，View 的引用未解除，静态集合类的使用（list,map）

内存泄漏中四种引用：软引用（内存不足时回收），虚引用（任何时候），强引用（不会被GC回收），弱引用（下次会被GC回收）



ANR：出现无响应的情形以及解决点,主线程阻塞，输入事件未及时处理，广播执行超时，解决方法是将耗时操作移到主线程里面，广播里面可以IntentService ，主线程阻塞使用 Handler 结合 postDelayed() 方法将操作延迟执行


自定义view：步骤1.创建自定义 View 类，构造方法重载调用，初始化画笔
                              2.定义自定义属性
                              3.绘制 View
                              4.重写触摸事件
 1. 基本原理
​​View 绘制流程​​：onMeasure() → onLayout() → onDraw()
​​View 生命周期​​：构造方法 → onAttachedToWindow() → onMeasure() → onLayout() → onDraw() → onDetachedFromWindow()
​​View 与 ViewGroup 的区别​​：ViewGroup 需要管理子 View 的测量和布局   

3种测量模式，布局左右上下，绘制
                  
6. 性能优化
​​避免过度绘制​​：减少不必要的绘制操作
​​invalidate() 与 postInvalidate()​​：局部刷新
​​使用硬件加速​​：setLayerType()
​​View 复用​​：避免频繁创建对象


层级	关键方法	作用	返回值含义
​​Activity​​	dispatchTouchEvent()	事件入口，最先接收	true：事件终止
​​ViewGroup​​	onInterceptTouchEvent()	决定是否拦截事件（仅ViewGroup有）	true：拦截，不向下传递
​​View​​	onTouchEvent()	最终消费事件	true：已消费，停止传递


动画：帧动画：帧动画是由一系列图像（帧）依次播放而组成的动画，类似于GIF动画
          补间动画：视图动画指通过对视图属性的变换（如旋转、缩放、移动、透明度改变）来实现动画效果，可以在xml或者Java文件实现
          属性动画：增强版补间动画，可以针对任何对象进行动画，支持时间插值器（Interpolator）


recyclerview四级缓存 1.Scrap 缓存-----临时存储仍在屏幕内的 ViewHolder
                                    2. Cache 缓存-------存储刚刚滑出屏幕的 ViewHolder。
                                    3.自定义缓存--------允许开发者自定义缓存逻辑
                                    4.回收池---------存储完全脱离屏幕的 ViewHolder。

线程池：1概念：线程池预先创建一组线程，任务提交时，线程池分配空闲线程执行任务，任务完成后线程返回池中等待下一个任务，避免频繁创建和销毁线程的开销。
               2线程池类型：FixedThreadPool
                                       CachedThreadPool
                                      SingleThreadExecutor
                                      ScheduledThreadPool
              3线程池的核心参数：核心线程数，最带线程数，线程空闲时间

回调/同步互斥锁/死锁：回调就是将一个函数（或方法）作为参数传递给另一个函数，并在适当的时机调用它，事件处理，mvp架构
                        synchronized是 Java 中最基本的同步机制，它可以用来修饰方法或代码块，确保同一时间只有一个线程可以执行被修饰的代码。

线程安全指的是多线程环境下，程序能够正确地处理共享资源，确保数据的一致性和行为的可预测性。

线程安全的核心概念：1.原子性，要么全部执行且执行过程中不被打断，或者全部不执行
                                    2.可见性，当一个线程修改了共享变量的值，其他线程能够立即得知这个修改。
                                    3.有序性，程序执行的顺序按照代码的先后顺序执行。
                                     保证线程安全的几种方式1.不可变对象2.同步互斥锁3.不可变数据结构4.线程封闭
死锁问题 的四个必要条件1.互斥条件2.占用等待资源3.循环等待 4.非抢占条件
经典案例threadA持有lock1，等待lock2。threadB持有lock2，等待lock1。两个线程互相等待，导致死锁。解决死锁的问题自然就是破坏四种必要条件中的一个就行。



事件分发：Activity--->ViewGroup--->View
                  dispatchTouchEvent()事件分发起点，逐层向下传递
                  onTouchEvent()当前View直接处理事件。
                  onInterceptTouchEvent()父View拦截子View的事件（仅ViewGroup有效）
                 触摸事件的四种形式：1.ACTION_DOWN   按下View
                                                     2.ACTION_MOVE   滑动View
                                                     3.ACTION_CANCLE  非人为原因结束本次事件
                                                     4.ACTION_UP  抬起View（与DOWN对应）


冒泡排序/选择排序：

      int a[]={1,3,8,9,10,23,77};
      int n=a.length;
      int t=0;
      boolean swapped;
      for(int i=0;i<n-1;i++)
 { //只需要排序n-1轮
           swapped=false;
          for(int j=0;j<n-1-i;j++)
         {
              if(a[j]>a[j+1])
              {
                  int temp=a[j];
                  a[j]=a[j+1];
                  a[j+1]=temp;
                  swapped=true;
                  t++;
              }
          }
          if(!swapped) break;
}

 int a[]={1,3,8,1,10,3,77};
        int n=a.length;
        int t=0;
        for(int i=0;i<n-1;i++){
            int mindex=i;
            for(int j=i+1;j<=n-1;j++){ //每一轮找到最小值的位置
                if(a[j]<a[mindex]){
                    mindex=j;
                }
            }
            int temp=a[i];   //将每一轮的最小值放在处在多少轮的位置上
            a[i]=a[mindex];
            a[mindex]=temp;
        }
        for (int i=0;i<=n-1;i++){
            System.out.println(a[i]+" ");
        }



存储方式：sharedPreferences,SQLIte,ContentProvider,File存储，网络存储


网络编程:OSI七层模型：物理层，数据链路层，网络层，传输层，会话层，表示层，应用层

tcp三次握手建立连接：1.客户端向服务器发出请求报文连接，报文首部中的同部位SYN=1，同时选择一个初始序列号 seq=x ，此时，TCP客户端进程进入了 SYN-SENT 同步已发送状态
                                      2.TCP服务器收到请求报文后，如果同意连接，则会向客户端发出确认报文。确认报文中应该 ACK=1，SYN=1，确认号是ack=x+1，同时也要为自己初始化一个序列号 seq=y，此时，TCP服务器进程进入了 SYN-RCVD 同步收到状态
                                      3.TCP客户端收到确认后，还要向服务器给出确认。确认报文的ACK=1，ack=y+1，自己的序列号seq=x+1，此时，TCP连接建立，客户端进入ESTABLISHED已建立连接状态 触发三次握手

              tcp四次挥手释放连接

              1.客户端发出连接释放报文，并且停止发送数据。释放数据报文首部，FIN=1，其序列号为seq=u（等于前面已经传送过来的数据的最后一个字节的序号加1），此时，客户端进入FIN-WAIT-1（终止等待1）状态
              2.服务器端接收到连接释放报文后，发出确认报文，ACK=1，ack=u+1，并且带上自己的序列号seq=v，此时，服务端就进入了CLOSE-WAIT 关闭等待状态
              3.客户端接收到服务器端的确认请求后，客户端就会进入FIN-WAIT-2（终止等待2）状态，等待服务器发送连接释放报文，服务器将最后的数据发送完毕后，就向客户端发送连接释放报文，服务器就进入了LAST-ACK（最后确认）状态，等待客户端的确认。
              4.客户端收到服务器的连接释放报文后，必须发出确认，ACK=1，ack=w+1，而自己的序列号是seq=u+1，此时，客户端就进入了TIME-WAIT（时间等待）状态，但此时TCP连接还未终止，必须要经过2MSL后（最长报文寿命），当客户端撤销相应的TCB后，客户端才会进入CLOSED关闭状态，服务器端接收到确认报文后，会立即进入CLOSED关闭状态，到这里TCP连接就断开了，四次挥手完成



java基础知识


mvc/mvp

MVP（Model-View-Presenter）
1. 组成部分
Model（模型）:
与 MVC 中的模型类似，负责处理应用程序的数据和业务逻辑。
View（视图）:
负责显示数据，但与用户的交互通过 Presenter 进行，而不是直接处理。
提供接口给 Presenter 实现数据展示和用户交互（如用户输入）。
Presenter（演示者）:
位于Model和View之间，负责处理视图提出的请求。
获取数据并更新视图，具体实现了用户界面的呈现逻辑。



网络编程
http工作原理特别简单，就是客户端向服务器发出一条 HTTP 请求，服务器收到请求之后会返回一些数据给客户端，然后客户端再对这些数据进行解析和处理就可以了
Android 上发送 HTTP 请求一般有两种方式：HttpURLConnection，OkHttp
URL url = new URL("http://www.baidu.com"); 
HttpURLConnection connection = (HttpURLConnection) url.openConnection();
GET 和 POST。GET 表示希望从服务器那里获取数据，而 POST 则表示希望
提交数据给服务器。写法如下：
connection.setRequestMethod("GET");
之后再调用 getInputStream()方法就可以获取到服务器返回的输入流了，剩下的任务就是
对输入流进行读取，
最后可以调用 disconnect()方法将这个 HTTP 连接关闭掉，如下所示：
connection.disconnect();

OkHttpClient client = new OkHttpClient(); 
接下来如果想要发起一条 HTTP 请求，就需要创建一个 Request 对象
可以通过 url()方法
来设置目标的网络地址，如下所示：
Request request = new Request.Builder() 
 .url("http://www.baidu.com") 
 .build();

在网络上传输数据时最常用的格式有两种：XML 和 JSON
解析 XML 格式：Pull 解析和 SAX 解析
pull解析：首先要获取到一个
XmlPullParserFactory 的实例，并借助这个实例得到 XmlPullParser 对象，然后调用
XmlPullParser 的 setInput()方法将服务器返回的 XML 数据设置进去就可以开始解析了。解
析的过程也非常简单，通过 getEventType()可以得到当前的解析事件，然后在一个 while 循环
中不断地进行解析，如果当前的解析事件不等于 XmlPullParser.END_DOCUMENT，说明解析工
作还没完成，调用 next()方法后可以获取下一个解析事件。
sax解析：

解析Json
JSONObject:解析 JSON 的代码真
的非常简单，由于我们在服务器中定义的是一个 JSON 数组，因此这里首先是将服务器返回的数
据传入到了一个 JSONArray 对象中。然后循环遍历这个 JSONArray，从中取出的每一个元素都
是一个 JSONObject 对象，每个 JSONObject 对象中又会包含 id、name 和 version 这些数据

谷歌Json:比如说一段 JSON 格式的数据如下所示：
{"name":"Tom","age":20} 
那我们就可以定义一个 Person 类，并加入 name 和 age 这两个字段，然后只需简单地调用
如下代码就可以将 JSON 数据自动解析成一个 Person 对象了：
Gson gson = new Gson(); 
Person person = gson.fromJson(jsonData, Person.class)




Rxjava/glide/okhttp/retrofit
 
okhttp高性能 HTTP/HTTPS 客户端，支持同步/异步请求、连接池、缓存、拦截器等。
应用拦截器：最早处理请求（如添加全局 Header）。网络拦截器：在建立连接前处理（如日志记录）。

Glide 是一个用于 Android 的图像加载和缓存库，主要用于高效地加载和显示图像.
                    优先内存缓存后磁盘缓存，如果都没有采用网络下载
活动资源 (Active Resources) → 内存缓存 (Memory Cache) → 磁盘缓存 (Disk Cache)

json是一种轻量级的数据交换格式，基于键值对的结构，JSON 由键值对组成，键和值之间用冒号分隔，键值对之间用逗号分隔。JSON 更轻量，易于解析，适合数据交换；XML 更复杂，适合文档标记和复杂数据结构。

rxjava




kotlin
 
