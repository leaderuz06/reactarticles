import { useSelector } from 'react-redux'
import { Input, TextArea } from '../ui'
function ArticleForm(props) {
    const {isLoading} = useSelector(state => state.article)
    const {title, setTitle, description, setDescription, body, setBody, formSubmit} = props
  return (
    <form onClick={formSubmit}>
        <Input label={'Title'} state={title} setState={setTitle}/>
        <TextArea label={'Description'} state={description} setState={setDescription} height='200px'/>
        <TextArea label={'Body'} state={body} setState={setBody} height='200px'/>
        <button className="btn btn-primary w-100 py-2 mt-3" disabled={isLoading} type="submit">{isLoading ? 'Loading...' : 'Create'}</button>
    </form>
  )
}

export default ArticleForm