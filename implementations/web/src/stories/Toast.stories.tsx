import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "@base-ui/react/toast";
import { ToastStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/Toast",
  component: Toast.Provider,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

const ToastExample = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  const { add, toasts } = Toast.useToastManager();

  return (
    <>
      <Button
        className={ButtonStyle.Button}
        data-variant="primary"
        onClick={() => add({ title, description })}
      >
        Show Toast
      </Button>
      <Toast.Portal>
        <Toast.Viewport className={ToastStyle.Viewport}>
          {toasts.map((toast) => (
            <Toast.Root
              key={toast.id}
              className={ToastStyle.Root}
              toast={toast}
            >
              <Toast.Content className={ToastStyle.Content}>
                <Toast.Title className={ToastStyle.Title}>
                  {toast.title}
                </Toast.Title>
                {toast.description && (
                  <Toast.Description className={ToastStyle.Description}>
                    {toast.description}
                  </Toast.Description>
                )}
                <Toast.Close className={ToastStyle.Close}>
                  Dismiss
                </Toast.Close>
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    </>
  );
};

const ToastStory = (props: { title: string; description: string }) => (
  <Toast.Provider>
    <ToastExample {...props} />
  </Toast.Provider>
);

export const Default: Story = {
  render: () => (
    <ToastStory
      title="Success!"
      description="Your action has been completed successfully."
    />
  ),
};

export const WithDescription: Story = {
  render: () => (
    <ToastStory
      title="Notification"
      description="This toast demonstrates a notification with additional context."
    />
  ),
};
