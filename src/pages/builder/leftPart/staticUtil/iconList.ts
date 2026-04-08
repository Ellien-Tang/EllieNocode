// 准备两张映射表,一个是从组件名字到组件图标的映射，一个是组件名字到组件里面文字的映射，也就是中文名


import 
{
  TabletOutlined,
  FrownOutlined,
  DoubleRightOutlined
} from '@ant-design/icons';

import type { AntdIconProps } from '@ant-design/icons/lib/components/AntdIcon';

//像是定义一个数据类型，这个类型的数据它的每个组成部分是由哪些数据类型组成的
interface ComponentIconMap {
  [key: string]: React.ComponentType<AntdIconProps>;
  //这里报错 unexpected any specify a different type，严格模式下不让用any
}

interface ComponentTextMap {
  [key: string]: string
}


//这里的冒号后面跟着的就是数据类型，这里用的是我们之前自己定义的数据类型
const componentIconMap: ComponentIconMap = {
  Button: TabletOutlined,
  Icon: FrownOutlined,
  Input: DoubleRightOutlined
}

const componentTextMap: ComponentTextMap = {
  Button: '按钮',
  Icon: '图标',
  Input: '输入框'
}

export {
  componentIconMap,
  componentTextMap
}