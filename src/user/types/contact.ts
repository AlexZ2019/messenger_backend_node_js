type Contact = {
  id: string;
  nickname: string;
  firstname: string;
  lastname: string;
} & LocalContact;

type LocalContact = {
  phoneHash: string;
  localName: string;
};
