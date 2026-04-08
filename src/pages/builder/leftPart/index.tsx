import "./index.css";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import * as components from "./component"; //component里的index.tsx导出了所有组件，
// 这里的components是一个对象，key是导出的时候的名字，value是组件本身，也就是一个函数

import { componentIconMap, componentTextMap } from "./staticUtil/iconList";



export default function LeftCom() {
  // const renderComponent = () => {
  //     return <div>
  //     {
  //         Object.keys(components).map(name => {
  //         return <div draggable key={name} className='componentItem'>
  //             <div style={{display: 'inline-block'}}><span>{name}</span></div>
  //         </div>
  //         })
  //     }
  //     </div>

  // }
  const onChange = () => {};
    const onDragStart = (name: string) => {
    return () => {
      window.nowCom = name
      //类型window& typeof globalThis上不存在属性nowcom
    }
  }

  const renderComponent = () => {
    return (
      <div className="componentGroup">
        {Object.keys(components).map((name) => {
          const Icon = componentIconMap[name]; //拿到组件图标
          const text = componentTextMap[name]; //拿到组件文字部分
          return (
            <div className="componentItem" key={name}>
              <div onDragStart={onDragStart(name)} draggable style={{ display: "inline-block" }}>
                <Icon style={{ marginRight: "10px" }} />
                <span>{text}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const items: TabsProps["items"] = [
    {
      key: "component",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          组件
        </div>
      ),
      children: renderComponent(),
    },
    {
      key: "data",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          数据
        </div>
      ),
      children: "Content of Tab Pane 2",
    },
  ];

    

  return (
    <div className="leftCom">
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  );
}
