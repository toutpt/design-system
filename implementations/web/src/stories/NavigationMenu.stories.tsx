import type { Meta, StoryObj } from "@storybook/react";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { NavigationMenuStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof NavigationMenu.Root> = {
  title: "Components/NavigationMenu",
  component: NavigationMenu.Root,
  argTypes: {
    defaultValue: {
      control: "text",
      description: "Default selected item value",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof NavigationMenu.Root>;

export const Default: Story = {
  args: {},
  render: () => (
    <NavigationMenu.Root className={NavigationMenuStyle.NavigationMenu}>
      <NavigationMenu.List className={NavigationMenuStyle.List}>
        <NavigationMenu.Item className={NavigationMenuStyle.Item} value="home">
          <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
            Home
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item className={NavigationMenuStyle.Item} value="about">
          <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
            About
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item className={NavigationMenuStyle.Item} value="services">
          <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
            Services
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item className={NavigationMenuStyle.Item} value="contact">
          <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
            Contact
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Indicator className={NavigationMenuStyle.Indicator} />
    </NavigationMenu.Root>
  ),
};

export const WithDropdown: Story = {
  args: {},
  render: () => (
    <NavigationMenu.Root className={NavigationMenuStyle.NavigationMenu}>
      <NavigationMenu.List className={NavigationMenuStyle.List}>
        <NavigationMenu.Item className={NavigationMenuStyle.Item} value="home">
          <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
            Home
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item className={NavigationMenuStyle.Item} value="products">
          <NavigationMenu.Trigger className={NavigationMenuStyle.Trigger}>
            Products
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className={NavigationMenuStyle.Content}>
            <NavigationMenu.Viewport className={NavigationMenuStyle.Viewport}>
              <NavigationMenu.List className={NavigationMenuStyle.List}>
                <NavigationMenu.Item className={NavigationMenuStyle.Item} value="product1">
                  <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
                    Product 1
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
                <NavigationMenu.Item className={NavigationMenuStyle.Item} value="product2">
                  <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
                    Product 2
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
                <NavigationMenu.Item className={NavigationMenuStyle.Item} value="product3">
                  <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
                    Product 3
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              </NavigationMenu.List>
            </NavigationMenu.Viewport>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item className={NavigationMenuStyle.Item} value="contact">
          <NavigationMenu.Link className={NavigationMenuStyle.Link} href="#">
            Contact
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Indicator className={NavigationMenuStyle.Indicator} />
    </NavigationMenu.Root>
  ),
};
