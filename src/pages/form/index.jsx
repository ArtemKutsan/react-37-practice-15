// src/pages/home/index.jsx
import Meta from '../../components/Meta';
import FormComponent from '../../components/FormComponent';

function FormPage() {
  return (
    <>
      <Meta title="Управление формой с множественными полями" />

      <div className="container max-w-3xl prose">
        <h1>React Lesson 37 Practice 15</h1>
        <h2>Task 1: Управление формой с множественными полями</h2>
        <FormComponent />
      </div>
    </>
  );
}

export default FormPage;
